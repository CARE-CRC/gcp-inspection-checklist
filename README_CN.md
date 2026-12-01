<div align="center">

<img src="https://raw.githubusercontent.com/CARE-CRC/.github/main/profile/assets/care-logo.svg" alt="C.A.R.E." width="360" />

<a href="https://github.com/CARE-CRC/gcp-inspection-checklist/blob/main/README.md"><img src="https://img.shields.io/badge/EN-English-2ea043?style=for-the-badge" alt="English" /></a>
<a href="https://github.com/CARE-CRC/gcp-inspection-checklist/blob/main/README_CN.md"><img src="https://img.shields.io/badge/中文-Chinese-e74c3c?style=for-the-badge" alt="中文" /></a>

<br />

# GCP 核查准备清单

### 依据公开标准整理的实用核查准备清单

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea043?style=flat-square)](LICENSE)
[![Site](https://img.shields.io/badge/站点-GitHub%20Pages-39d0d8?style=flat-square)](https://care-crc.github.io/gcp-inspection-checklist/)

</div>

---

> 🌐 **语言：** [英文](README.md) · 中文 · [组织](https://github.com/CARE-CRC) · [主页](https://care-crc.github.io/)

---
## 功能

依据公开 **GCP / NMPA 核查主题**整理的中英双语交互式清单，覆盖七大领域——人员、伦理与知情同意、方案、试验用药品、数据与记录、安全性报告、必备文件——共 **29 个可核查项**。

- 核查一项勾选一项，进度保存在浏览器中（`localStorage`）。
- 一键切换中英文——界面与所有条目同步切换。
- 可打印或存为 PDF，供离线核查走查。
- 数据存储于 [`checklist.json`](checklist.json)，便于扩展或翻译。

> ⚠️ 教育性工具，**非**监管裁定；请始终遵循现行法规、已批准方案与本机构 SOP。

## 本地运行

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 结构

| 文件 | 用途 |
| :--- | :--- |
| `index.html` | 双语交互式清单（Pages 入口） |
| `i18n.js` | 中英文界面词条 |
| `checklist.json` | 7 大主题、29 条目，中英双语文本 |
| `README.md` / `README_CN.md` | 本文档 |

---

<div align="center">

<sub>以关怀为根，以证据为证 · Care as Root, Evidence as Proof</sub>

<sub>属于 [C.A.R.E.](https://github.com/CARE-CRC)——合规 · 精准 · 严谨 · 伦理。</sub>

</div>
