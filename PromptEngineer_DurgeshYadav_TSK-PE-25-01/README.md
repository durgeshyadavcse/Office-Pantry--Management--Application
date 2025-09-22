# Prompt Engineer Task: Durgesh Yadav (TSK-PE-25-01)

This repository contains the deliverables for the prompt engineering task.

## Structure

- `Application_Screens/`
  - `Login_Screen.png`
  - `Admin_Dashboard.png`
  - `Log_Consumption.png`
  - `Vendor_Dashboard.png`
  - `Reports_Invoice.png`
  - `Settings_Profile.png` (optional)
- `AI_Chat_Transcript/`
  - `transcript.txt`
- `Documentation_Report/`
  - `Report.md` (authoring source)
  - `Report.pdf` (final exported report)
- `README.md`

## Instructions

- Replace the placeholder images in `Application_Screens/` with actual screenshots.
- Capture the conversation in `AI_Chat_Transcript/transcript.txt` using the provided template.
- Author your report in `Documentation_Report/Report.md`. When finalized, export it to PDF as `Documentation_Report/Report.pdf`.

### Exporting Report.md to PDF

You can export to PDF using one of the following:

- Microsoft Word or Google Docs: copy `Report.md` content and export to PDF.
- Pandoc (recommended):
  - Install Pandoc and a PDF engine (e.g., TeX Live or wkhtmltopdf).
  - Run: `pandoc Documentation_Report/Report.md -o Documentation_Report/Report.pdf`

## Prototype (High-Fidelity Screens)

- Location: `prototype/`
- Open: Double-click `prototype/index.html` in your browser. Use the sidebar to navigate all screens.
- Technology: Pure HTML/CSS with Chart.js via CDN. No build step required.

### Screen-to-file mapping (capture these as PNG):
- Login → `prototype/login.html` → save screenshot as `Application_Screens/Login_Screen.png`
- Admin Dashboard → `prototype/admin-dashboard.html` → `Application_Screens/Admin_Dashboard.png`
- Log Consumption → `prototype/log-consumption.html` → `Application_Screens/Log_Consumption.png`
- Vendor Dashboard → `prototype/vendor-dashboard.html` → `Application_Screens/Vendor_Dashboard.png`
- Reports & Invoices → `prototype/reports-invoice.html` → `Application_Screens/Reports_Invoice.png`
- Settings / Profile → `prototype/settings-profile.html` → `Application_Screens/Settings_Profile.png` (optional)

### Screenshot tips
- Use a consistent resolution (e.g., 1440×900) for a clean, uniform report.
- Hide browser bookmarks/toolbars if possible to focus on the UI.
- Ensure the entire page’s hero/gradient background is visible.

## Naming & Versioning

- Use the existing filenames. If you produce multiple versions, suffix with `v2`, `v3`, etc.
- Keep a simple changelog below.

## Changelog

- v1.0 (initial): Created structure, templates, and placeholders.
