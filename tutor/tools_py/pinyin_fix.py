"""pypinyin 读音纠正：多音字按词定音，给朗读/TTS 和拼音教学用。

本地免费 TTS（MeloTTS）对多音字经常读错（如「银行」的行、「长大」的长）。
这里先用词表把常见多音词锁定读音，输出分段拼音与标注文本，
上层可据此替换/标注后再送 TTS，或在板书上显示正确拼音。

- 有 pypinyin：词表优先（最长匹配），其余字用 pypinyin 带调拼音。
- 无 pypinyin：降级为只报词表中命中的多音词读音，其余拼音留空，
  报告标 degraded，不假装读对了。
"""
from __future__ import annotations

try:
    from pypinyin import Style, lazy_pinyin
except Exception:
    lazy_pinyin = None
    Style = None

# 常见多音词定音表：词 -> (拼音[带调, 空格分隔], 说明)
# 只收 K12 课文/题目高频、且 TTS 易错的；扩表直接往这里加。
POLYPHONE_WORDS: dict[str, tuple[str, str]] = {
    "银行": ("yín háng", "行=行业，háng"), "行长": ("háng zhǎng", "行=háng，长=zhǎng"),
    "行走": ("xíng zǒu", "行=xíng"), "行业": ("háng yè", "行=háng"),
    "长大": ("zhǎng dà", "长=zhǎng"), "长短": ("cháng duǎn", "长=cháng"),
    "长城": ("cháng chéng", "长=cháng"), "生长": ("shēng zhǎng", "长=zhǎng"),
    "音乐": ("yīn yuè", "乐=yuè"), "快乐": ("kuài lè", "乐=lè"),
    "重复": ("chóng fù", "重=chóng"), "重要": ("zhòng yào", "重=zhòng"),
    "重量": ("zhòng liàng", "重=zhòng"), "重新": ("chóng xīn", "重=chóng"),
    "还是": ("hái shì", "还=hái"), "还给": ("huán gěi", "还=huán"),
    "还有": ("hái yǒu", "还=hái"), "归还": ("guī huán", "还=huán"),
    "都是": ("dōu shì", "都=dōu"), "都市": ("dū shì", "都=dū"),
    "首都": ("shǒu dū", "都=dū"), "方便": ("fāng biàn", "便=biàn"),
    "便宜": ("pián yi", "便=pián"), "参加": ("cān jiā", "参=cān"),
    "人参": ("rén shēn", "参=shēn"), "差不多": ("chà bu duō", "差=chà"),
    "差别": ("chā bié", "差=chā"), "出差": ("chū chāi", "差=chāi"),
    "睡觉": ("shuì jiào", "觉=jiào"), "觉得": ("jué de", "觉=jué"),
    "干净": ("gān jìng", "干=gān"), "干部": ("gàn bù", "干=gàn"),
    "干活": ("gàn huó", "干=gàn"), "发芽": ("fā yá", "发=fā"),
    "头发": ("tóu fa", "发=fa 轻声"), "发现": ("fā xiàn", "发=fā"),
    "出发": ("chū fā", "发=fā"), "爱好": ("ài hào", "好=hào"),
    "好像": ("hǎo xiàng", "好=hǎo"), "好吃": ("hǎo chī", "好=hǎo"),
    "多少": ("duō shǎo", "少=shǎo"), "少年": ("shào nián", "少=shào"),
    "了解": ("liǎo jiě", "了=liǎo"), "好了": ("hǎo le", "了=le 轻声"),
    "为了": ("wèi le", "了=le 轻声"), "目的": ("mù dì", "的=dì"),
    "的确": ("dí què", "的=dí"), "土地": ("tǔ dì", "地=dì"),
    "似的": ("shì de", "似=shì"), "似乎": ("sì hū", "似=sì"),
    "薄荷": ("bò he", "薄=bò"), "单薄": ("dān bó", "薄=bó"),
    "处理": ("chǔ lǐ", "处=chǔ"), "到处": ("dào chù", "处=chù"),
    "宿舍": ("sù shè", "舍=shè"), "舍得": ("shě de", "舍=shě"),
    "盛饭": ("chéng fàn", "盛=chéng"), "盛大": ("shèng dà", "盛=shèng"),
    "载重": ("zài zhòng", "载=zài"), "记载": ("jì zǎi", "载=zǎi"),
    "下载": ("xià zǎi", "载=zǎi"), "系鞋带": ("jì xié dài", "系=jì"),
    "关系": ("guān xì", "系=xì"), "系统": ("xì tǒng", "系=xì"),
    "薄纸": ("báo zhǐ", "薄=báo"), "削铅笔": ("xiāo qiān bǐ", "削=xiāo"),
    "剥削": ("bō xuē", "削=xuē"), "应答": ("yìng dá", "应=yìng"),
    "应该": ("yīng gāi", "应=yīng"), "答应": ("dā ying", "应=ying 轻声"),
    "称呼": ("chēng hu", "称=chēng"), "称心": ("chèn xīn", "称=chèn"),
    "教书": ("jiāo shū", "教=jiāo"), "教育": ("jiào yù", "教=jiào"),
    "教室": ("jiào shì", "教=jiào"), "背包": ("bēi bāo", "背=bēi"),
    "背诵": ("bèi sòng", "背=bèi"), "背后": ("bèi hòu", "背=bèi"),
    "空地": ("kòng dì", "空=kòng"), "天空": ("tiān kōng", "空=kōng"),
    "空缺": ("kòng quē", "空=kòng"), "中间": ("zhōng jiān", "中=zhōng"),
    "中奖": ("zhòng jiǎng", "中=zhòng"), "打中": ("dǎ zhòng", "中=zhòng"),
    "为难": ("wéi nán", "为=wéi"), "因为": ("yīn wèi", "为=wèi"),
    "成为": ("chéng wéi", "为=wéi"), "行为": ("xíng wéi", "为=wéi"),
    "得意": ("dé yì", "得=dé"), "觉得": ("jué de", "得=de 轻声"),
    "跑得快": ("pǎo de kuài", "得=de 轻声"), "非得": ("fēi děi", "得=děi"),
    "着急": ("zháo jí", "着=zháo"), "看着": ("kàn zhe", "着=zhe 轻声"),
    "着凉": ("zháo liáng", "着=zháo"), "穿着": ("chuān zhuó", "着=zhuó"),
    "弹琴": ("tán qín", "弹=tán"), "子弹": ("zǐ dàn", "弹=dàn"),
    "弹力": ("tán lì", "弹=tán"), "散步": ("sàn bù", "散=sàn"),
    "散文": ("sǎn wén", "散=sǎn"), "分散": ("fēn sàn", "散=sàn"),
    "弯曲": ("wān qū", "曲=qū"), "歌曲": ("gē qǔ", "曲=qǔ"),
    "曲折": ("qū zhé", "曲=qū"), "模样": ("mú yàng", "模=mú"),
    "模型": ("mó xíng", "模=mó"), "模具": ("mú jù", "模=mú"),
    "结实": ("jiē shi", "结=jiē"), "结果": ("jié guǒ", "结=jié"),
    "结巴": ("jiē ba", "结=jiē"), "钻研": ("zuān yán", "钻=zuān"),
    "钻石": ("zuàn shí", "钻=zuàn"), "电钻": ("diàn zuàn", "钻=zuàn"),
    "挨打": ("ái dǎ", "挨=ái"), "挨着": ("āi zhe", "挨=āi"),
    "宁愿": ("nìng yuàn", "宁=nìng"), "安宁": ("ān níng", "宁=níng"),
    "宁可": ("nìng kě", "宁=nìng"), "供给": ("gōng jǐ", "供=gōng"),
    "供品": ("gòng pǐn", "供=gòng"), "口供": ("kǒu gòng", "供=gòng"),
}
_MAX_WORD = max(len(w) for w in POLYPHONE_WORDS)


def _char_pinyin(ch: str) -> str:
    if lazy_pinyin is None or not ("\u4e00" <= ch <= "\u9fff"):
        return ""
    return lazy_pinyin(ch, style=Style.TONE)[0]


def reading_segments(text: str) -> dict:
    """把文本切成段：多音词段带定音与说明，其余逐字拼音。

    返回 {segments:[{text,pinyin,polyphone,note}], annotated, degraded}
    annotated 形如「银行[yín háng]行长[háng zhǎng]…」供 TTS 前处理/板书。
    """
    text = text or ""
    segments, found = [], []
    i = 0
    buf: list[str] = []

    def flush():
        if buf:
            s = "".join(buf)
            segments.append({
                "text": s,
                "pinyin": " ".join(p for p in (_char_pinyin(c) for c in s)
                                   if p),
                "polyphone": False, "note": ""})
            buf.clear()

    while i < len(text):
        hit = None
        for ln in range(min(_MAX_WORD, len(text) - i), 1, -1):
            w = text[i:i + ln]
            if w in POLYPHONE_WORDS:
                hit = w
                break
        if hit:
            flush()
            py, note = POLYPHONE_WORDS[hit]
            segments.append({"text": hit, "pinyin": py,
                             "polyphone": True, "note": note})
            found.append({"word": hit, "pinyin": py, "note": note,
                          "index": i})
            i += len(hit)
        else:
            buf.append(text[i])
            i += 1
    flush()
    annotated = "".join(
        f"{s['text']}[{s['pinyin']}]" if s["polyphone"] else s["text"]
        for s in segments)
    return {"segments": segments, "polyphones": found,
            "annotated": annotated,
            "backend": "pypinyin+word-table" if lazy_pinyin else "word-table-only",
            "degraded": lazy_pinyin is None}


def pinyin_of(text: str) -> dict:
    """整句带调拼音（多音词已按词表纠正）。"""
    r = reading_segments(text)
    py = " ".join(s["pinyin"] for s in r["segments"] if s["pinyin"])
    return {"text": text, "pinyin": py, "polyphones": r["polyphones"],
            "annotated": r["annotated"], "degraded": r["degraded"]}
