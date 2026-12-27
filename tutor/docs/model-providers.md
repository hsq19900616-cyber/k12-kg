# 模型供应商：GPT 与国产都保留，服务器切换

用户 2026-12-25 决定：GPT 和国产模型都保留，内测对比后再确定最终用哪家。

## 路线

- **国内版**：默认国产视觉模型直连（DeepSeek / 通义 / 豆包 / Kimi 候选），不用 VPN；
  不走境外中转灰色路线给国内用户供 GPT。
- **海外版**：可切 GPT。
- **切换方式**：供应商在**服务器配置**里切换，U盘程序不动、不用升级；
  客户端只带 `edition`（cn/overseas）和 `providerHint`，服务器配置说了算。
- 所有厂商 API 密钥只放服务器环境变量，绝不进 U盘、绝不进客户端代码。

## 服务器配置模板（示例，无真实密钥）

```json
{
  "editionDefaults": { "cn": "deepseek", "overseas": "gpt" },
  "providers": {
    "deepseek": { "enabled": true,  "apiKeyEnv": "DEEPSEEK_API_KEY", "model": "<内测后填>" },
    "qwen":     { "enabled": false, "apiKeyEnv": "QWEN_API_KEY",     "model": "<内测后填>" },
    "doubao":   { "enabled": false, "apiKeyEnv": "DOUBAO_API_KEY",   "model": "<内测后填>" },
    "kimi":     { "enabled": false, "apiKeyEnv": "KIMI_API_KEY",     "model": "<内测后填>" },
    "gpt":      { "enabled": false, "apiKeyEnv": "OPENAI_API_KEY",   "model": "<内测后填>", "overseasOnly": true }
  },
  "fallback": ["qwen", "doubao"]
}
```

## 模型对比测试计划（内测里程碑）

同一批中小学题目（数学+物理，小学/初中/高中各若干，含看图题、公式题、易错题），
每家候选模型跑同一套提示词与板书指令协议，记录：

| 指标 | 怎么测 |
|---|---|
| 讲题准确率 | 答案正确、推导无错、错因诊断对不对，人工抽检打分 |
| 板书指令质量 | 指令可解析率、坐标合理、公式引用节点标注对不对、逐笔渲染成功率 |
| 延迟 | 首字延迟、整段讲解完成时间（看屏+语音场景） |
| 成本 | 每题/每小时实际计费，换算到售价毛利 |

产出对比表给用户拍板：国内版默认哪家、海外版是否用 GPT、是否按难度分档调用
（简单题便宜模型、难题强模型）。对比完成前不锁定任何一家、不买大额额度。
