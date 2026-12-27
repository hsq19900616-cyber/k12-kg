// U盘AI私教 · Tauri 骨架
//
// 两个窗口（见 tauri.conf.json）：
//   - main：380x640 悬浮小窗，置顶，启动可见。前端 src/index.html
//   - overlay：全屏透明批注层，置顶，默认隐藏、默认鼠标穿透（不挡下面软件的操作）。
//     前端 src/index.html?window=overlay（同一入口文件，靠 query 区分身份）
//
// 前端调用方式（已开 withGlobalTauri，无需打包工具）：
//   const { invoke } = window.__TAURI__.core;
//   await invoke('toggle_overlay');          // -> bool，现在是否可见
//   await invoke('get_data_dir');            // -> string，U盘 data/ 绝对路径
//   await invoke('emergency_stop');          // 隐藏批注层 + 广播 emergency-stop 事件
//   window.__TAURI__.event.listen('emergency-stop', (e) => { /* 停看屏/停语音/断会话 */ });
//
// 紧急停止全局快捷键：Ctrl+Shift+Esc（Mac 同样是 Ctrl，不是 Cmd）。

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::path::PathBuf;

use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager};
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState};

const OVERLAY_LABEL: &str = "overlay";
const EMERGENCY_STOP_EVENT: &str = "emergency-stop";

#[derive(Clone, Serialize)]
struct EmergencyStopPayload {
    /// 触发来源："command"（前端按钮）或 "shortcut"（全局快捷键）
    source: &'static str,
}

/// 数据目录：程序同目录下的 data/（U盘根目录/data）。
///
/// - Windows / Linux：exe 所在目录/data
/// - Mac：exe 在「点我启动-Mac.app/Contents/MacOS/」里，若按 exe 同目录算会写进
///   .app 包内部（破坏签名、拔盘也带不走），所以上溯到 .app 所在目录（U盘根目录）/data。
/// - 开发/测试可用环境变量 USB_AI_TUTOR_DATA_DIR 覆盖（正式U盘运行不要设）。
fn resolve_data_dir() -> Result<PathBuf, String> {
    if let Ok(dir) = std::env::var("USB_AI_TUTOR_DATA_DIR") {
        if !dir.trim().is_empty() {
            return Ok(PathBuf::from(dir));
        }
    }

    let exe = std::env::current_exe().map_err(|e| format!("无法定位程序路径: {e}"))?;
    let exe_dir = exe
        .parent()
        .ok_or_else(|| "程序路径没有父目录".to_string())?
        .to_path_buf();

    // Mac .app 包：.../点我启动-Mac.app/Contents/MacOS/<exe> -> U盘根目录
    let base = if exe_dir.ends_with("Contents/MacOS") {
        exe_dir
            .ancestors()
            .nth(3) // MacOS -> Contents -> .app -> U盘根目录
            .map(|p| p.to_path_buf())
            .unwrap_or(exe_dir)
    } else {
        exe_dir
    };

    Ok(base.join("data"))
}

/// 返回 data/ 绝对路径，并确保 data/ 与 data/records/ 存在。
/// 前端所有配置、激活状态、记录都写这里，不要写系统目录（免安装、不留痕迹）。
#[tauri::command]
fn get_data_dir() -> Result<String, String> {
    let data_dir = resolve_data_dir()?;
    std::fs::create_dir_all(data_dir.join("records"))
        .map_err(|e| format!("无法创建数据目录 {}: {e}（U盘是否只读/已拔出？）", data_dir.display()))?;
    Ok(data_dir.to_string_lossy().into_owned())
}

fn overlay_window(app: &AppHandle) -> Result<tauri::WebviewWindow, String> {
    app.get_webview_window(OVERLAY_LABEL)
        .ok_or_else(|| "批注层窗口不存在（tauri.conf.json 里 label=overlay 的窗口被删了？）".to_string())
}

/// 显示/隐藏批注层，返回切换后是否可见。
#[tauri::command]
fn toggle_overlay(app: AppHandle) -> Result<bool, String> {
    let overlay = overlay_window(&app)?;
    if overlay.is_visible().map_err(|e| e.to_string())? {
        overlay.hide().map_err(|e| e.to_string())?;
        Ok(false)
    } else {
        overlay.show().map_err(|e| e.to_string())?;
        // 每次显示都重新压到最上层，防止被其它置顶窗盖住
        let _ = overlay.set_always_on_top(true);
        // 显示后再设鼠标穿透：隐藏窗未实现（realize）时设置会在 Linux 上 panic
        let _ = overlay.set_ignore_cursor_events(true);
        Ok(true)
    }
}

#[tauri::command]
fn show_overlay(app: AppHandle) -> Result<(), String> {
    let overlay = overlay_window(&app)?;
    overlay.show().map_err(|e| e.to_string())?;
    let _ = overlay.set_always_on_top(true);
    let _ = overlay.set_ignore_cursor_events(true);
    Ok(())
}

#[tauri::command]
fn hide_overlay(app: AppHandle) -> Result<(), String> {
    overlay_window(&app)?.hide().map_err(|e| e.to_string())
}

/// 批注层鼠标穿透开关。默认穿透（AI 画、用户照常操作下面软件）；
/// 需要点板书上的公式深挖时，前端先 invoke('set_overlay_click_through', { clickThrough: false })。
#[tauri::command]
fn set_overlay_click_through(app: AppHandle, click_through: bool) -> Result<(), String> {
    overlay_window(&app)?
        .set_ignore_cursor_events(click_through)
        .map_err(|e| e.to_string())
}

/// U盘 data/ 文件白名单：只允许前端读写这两个文件，防路径穿越。
fn data_file_path(name: &str) -> Result<PathBuf, String> {
    match name {
        "state.json" | "config.json" => Ok(resolve_data_dir()?.join(name)),
        _ => Err(format!("不允许访问 data/{name}")),
    }
}

/// 读 data/ 下白名单文件；不存在返回 null（首次启动属正常）。
#[tauri::command]
fn read_data_file(name: String) -> Result<Option<String>, String> {
    let path = data_file_path(&name)?;
    match std::fs::read_to_string(&path) {
        Ok(s) => Ok(Some(s)),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(format!("读取 {} 失败: {e}", path.display())),
    }
}

/// 原子写 data/ 下白名单文件（先写 .tmp 再改名，拔盘不写坏原文件）。
#[tauri::command]
fn write_data_file(name: String, content: String) -> Result<(), String> {
    let path = data_file_path(&name)?;
    let dir = path.parent().ok_or("数据目录无效")?;
    std::fs::create_dir_all(dir).map_err(|e| format!("无法创建数据目录: {e}"))?;
    let tmp = path.with_extension("json.tmp");
    std::fs::write(&tmp, content).map_err(|e| format!("写入 {} 失败: {e}", tmp.display()))?;
    std::fs::rename(&tmp, &path).map_err(|e| format!("保存 {} 失败: {e}", path.display()))
}

fn base64_encode(data: &[u8]) -> String {
    const T: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::with_capacity(data.len().div_ceil(3) * 4);
    for chunk in data.chunks(3) {
        let b = [chunk[0], *chunk.get(1).unwrap_or(&0), *chunk.get(2).unwrap_or(&0)];
        out.push(T[(b[0] >> 2) as usize] as char);
        out.push(T[(((b[0] & 3) << 4) | (b[1] >> 4)) as usize] as char);
        out.push(if chunk.len() > 1 { T[(((b[1] & 15) << 2) | (b[2] >> 6)) as usize] as char } else { '=' });
        out.push(if chunk.len() > 2 { T[(b[2] & 63) as usize] as char } else { '=' });
    }
    out
}

/// 截屏讲题：截主屏幕为 PNG，返回 data URL 给前端喂拍照预览流程。
/// 用系统自带工具，不引第三方依赖：
/// - Mac: screencapture（需用户在系统设置允许「屏幕录制」，未授权时截到桌面壁纸/报错）
/// - Windows: PowerShell + System.Drawing（主屏；多屏只截主屏，框选截屏待后续）
/// - Linux: 依次试 gnome-screenshot / scrot / grim / ImageMagick import（开发验证用）
/// 临时图写 data/records/ 后立即删除，不留屏截图在U盘上。
#[tauri::command]
fn capture_screen() -> Result<String, String> {
    let dir = resolve_data_dir()?.join("records");
    std::fs::create_dir_all(&dir).map_err(|e| format!("无法创建数据目录: {e}"))?;
    let path = dir.join("screen-capture.png");
    let p = path.to_string_lossy().into_owned();

    #[cfg(target_os = "macos")]
    let attempts: Vec<Vec<String>> = vec![vec!["screencapture".into(), "-x".into(), p.clone()]];
    #[cfg(target_os = "windows")]
    let attempts: Vec<Vec<String>> = {
        let script = format!(
            "Add-Type -AssemblyName System.Windows.Forms,System.Drawing; \
             $b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds; \
             $bmp=New-Object System.Drawing.Bitmap $b.Width,$b.Height; \
             $g=[System.Drawing.Graphics]::FromImage($bmp); \
             $g.CopyFromScreen($b.Location,[System.Drawing.Point]::Empty,$b.Size); \
             $bmp.Save('{}',[System.Drawing.Imaging.ImageFormat]::Png)",
            p.replace('\'', "''")
        );
        vec![vec!["powershell".into(), "-NoProfile".into(), "-Command".into(), script]]
    };
    #[cfg(target_os = "linux")]
    let attempts: Vec<Vec<String>> = vec![
        vec!["gnome-screenshot".into(), "-f".into(), p.clone()],
        vec!["scrot".into(), p.clone()],
        vec!["grim".into(), p.clone()],
        vec!["import".into(), "-window".into(), "root".into(), p.clone()],
    ];
    #[cfg(not(any(target_os = "macos", target_os = "windows", target_os = "linux")))]
    let attempts: Vec<Vec<String>> = vec![];

    let mut last_err = String::from("当前系统不支持截屏");
    for cmd in &attempts {
        match std::process::Command::new(&cmd[0]).args(&cmd[1..]).output() {
            Ok(out) if out.status.success() && path.exists() => {
                let bytes = std::fs::read(&path)
                    .map_err(|e| format!("读取截屏图失败: {e}"))?;
                let _ = std::fs::remove_file(&path);
                if bytes.is_empty() {
                    return Err("截屏图为空（Mac 请检查「屏幕录制」权限）".into());
                }
                return Ok(format!("data:image/png;base64,{}", base64_encode(&bytes)));
            }
            Ok(out) => {
                last_err = format!(
                    "{} 失败: {}",
                    cmd[0],
                    String::from_utf8_lossy(&out.stderr).trim()
                );
            }
            Err(e) => last_err = format!("{} 不可用: {e}", cmd[0]),
        }
    }
    Err(format!("截屏失败（{last_err}）。可改用拍照/选图讲题"))
}

fn emergency_stop_inner(app: &AppHandle, source: &'static str) {
    // 先藏批注层：哪怕前端卡死，屏幕也要立刻恢复干净
    if let Some(overlay) = app.get_webview_window(OVERLAY_LABEL) {
        let _ = overlay.hide();
    }
    // 再广播给所有窗口：停看屏、停语音、停操作、断会话由前端/core 负责
    let _ = app.emit(EMERGENCY_STOP_EVENT, EmergencyStopPayload { source });
}

/// 紧急停止：隐藏批注层 + 向所有窗口广播 `emergency-stop` 事件。
/// 全局快捷键 Ctrl+Shift+Esc 走同一条路径。
#[tauri::command]
fn emergency_stop(app: AppHandle) {
    emergency_stop_inner(&app, "command");
}

fn main() {
    tauri::Builder::default()
        .plugin(
            tauri_plugin_global_shortcut::Builder::new()
                .with_handler(|app, _shortcut, event| {
                    if event.state() == ShortcutState::Pressed {
                        emergency_stop_inner(app, "shortcut");
                    }
                })
                .build(),
        )
        .invoke_handler(tauri::generate_handler![
            toggle_overlay,
            show_overlay,
            hide_overlay,
            set_overlay_click_through,
            get_data_dir,
            read_data_file,
            write_data_file,
            capture_screen,
            emergency_stop
        ])
        .setup(|app| {
            // 批注层鼠标穿透在每次显示时设置（toggle_overlay/show_overlay）：
            // 隐藏窗尚未 realize 时设置会在 Linux 上 panic，故不在 setup 里做。

            // 紧急停止全局快捷键 Ctrl+Shift+Esc；注册失败（如被其它软件占用）不阻止启动，
            // 小窗上的红色停止按钮仍可用。
            let shortcut = Shortcut::new(Some(Modifiers::CONTROL | Modifiers::SHIFT), Code::Escape);
            if let Err(e) = app.global_shortcut().register(shortcut) {
                eprintln!("警告：紧急停止快捷键 Ctrl+Shift+Esc 注册失败（可能被占用）: {e}");
            }

            // 启动即确保 data/ 就绪；失败只警告，前端调 get_data_dir 时会拿到明确错误
            if let Err(e) = get_data_dir() {
                eprintln!("警告：{e}");
            }
            Ok(())
        })
        .on_window_event(|window, event| {
            // 批注层不许被 Alt+F4 之类关掉（关了就再也调不出来），改为隐藏；
            // 主窗关闭 = 退出程序，走默认行为。
            if window.label() == OVERLAY_LABEL {
                if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                    api.prevent_close();
                    let _ = window.hide();
                }
            }
        })
        .run(tauri::generate_context!())
        .expect("U盘AI私教启动失败");
}
