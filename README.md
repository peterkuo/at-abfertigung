# AT Abfertigung Neu Calc (`at-abfertigung`)

An offline-first calculator for Austria's **Abfertigung Neu** (*Betriebliches Mitarbeiter- und Selbständigenvorsorgegesetz*, **BMSVG**), designed for iPhone, iPad, Android, and desktop browsers.

## Features

- **1.53% Employer Contributions on 14 Salaries**: Calculates monthly and cumulative employer contributions in exact integer Euro cents (14-salary Austrian standard or 12-salary option, with optional first-month exemption per § 6(1) BMSVG).
- **36-Month Eligibility Check (§ 14 BMSVG)**: Uses DST-safe `Date.UTC()` calendar math combined with prior BV-Kasse contribution months and termination reason (`employer_termination`, `mutual`, `fixed_term`, `employee_resignation`, `retirement`, plus statutory exceptions).
- **6% Cash Payout vs. Tax-Free Transfer**: Side-by-side comparison of net cash payout after 6% flat wage tax (§ 67(3) EStG) versus 0%-tax rollover into a new BV-Kasse or Pensionskasse / supplementary pension.
- **Export & Print**: Clean A4 print sheet (`@media print`), one-tap summary copy, and formula-injection-safe UTF-8 BOM CSV export.
- **100% Local & Offline**: Zero external runtime requests or uploads. Bilingual German/English UI (`de`, `en`), standalone offline HTML download, and PWA caching.

> **Disclaimer**: For estimation reference only (`2025-2026` BMSVG & § 67(3) EStG rules). Not formal legal or tax advice. Authoritative figures come from your *Betriebliche Vorsorgekasse* (BV-Kasse) and BMAW / USP Austria.

## Development

Use Node.js 22.15+ or 24+ and Git from the repository root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Public Directory

Listed in [TaiOne Web Apps](https://peterkuo.github.io/webApps/) under Austria (`AT`) regional tools (`v001 · Beta`).

## Author and License

I write under the pen name **TaiOne**, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
