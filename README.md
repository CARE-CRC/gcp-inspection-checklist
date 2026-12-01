<div align="center">

<img src="https://raw.githubusercontent.com/CARE-CRC/.github/main/profile/assets/care-logo.svg" alt="C.A.R.E." width="360" />

<a href="https://github.com/CARE-CRC/gcp-inspection-checklist/blob/main/README_CN.md"><img src="https://img.shields.io/badge/中文-Chinese-e74c3c?style=for-the-badge" alt="中文" /></a>
<a href="https://github.com/CARE-CRC/gcp-inspection-checklist/blob/main/README.md"><img src="https://img.shields.io/badge/EN-English-2ea043?style=for-the-badge" alt="English" /></a>

<br />

# GCP Inspection Checklist

### A practical, source-backed inspection readiness checklist

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea043?style=flat-square)](LICENSE)
[![Site](https://img.shields.io/badge/Site-GitHub%20Pages-39d0d8?style=flat-square)](https://care-crc.github.io/gcp-inspection-checklist/)

</div>

---

> 🌐 **Language:** English · [Chinese](README_CN.md) · [Organization](https://github.com/CARE-CRC) · [Homepage](https://care-crc.github.io/)

---
## What it does

A bilingual, interactive checklist mapped to public **GCP / NMPA inspection themes**. It covers seven areas — personnel, ethics & consent, protocol, investigational product, data & records, safety reporting, and essential documents — with **29 verifiable items**.

- Tick items as you verify them; progress is saved in your browser (`localStorage`).
- Switch EN / 中文 in one click — the whole interface and all items follow.
- Print or save as PDF for an offline audit walkthrough.
- Data lives in [`checklist.json`](checklist.json) — easy to extend or translate.

> ⚠️ Educational tool. It is **not** a regulatory ruling — always follow current laws, the approved protocol, and your institution's SOPs.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Structure

| File | Purpose |
| :--- | :--- |
| `index.html` | Bilingual interactive checklist (Pages entry) |
| `i18n.js` | EN / 中文 interface strings |
| `checklist.json` | 7 themes, 29 items, EN + 中文 text |
| `README.md` / `README_CN.md` | This documentation |

---

<div align="center">

<sub>Care as Root, Evidence as Proof · 以关怀为根，以证据为证</sub>

<sub>Part of [C.A.R.E.](https://github.com/CARE-CRC) — Compliance · Accuracy · Rigor · Ethics.</sub>

</div>
