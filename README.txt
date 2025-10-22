Shalom-Retina v9 Final (SECSH v1.0)

Files:
- index.html
- manifest.json
- service-worker.js
- assets/shalom_logo.png

Instructions:
1. Create a folder, place these files inside. Create 'assets' folder and put shalom_logo.png there.
2. Test locally:
   - For service-worker to work, serve over HTTP(S). In the folder run:
     python -m http.server 8000
     then open http://localhost:8000 in the browser.
3. To host on GitHub Pages:
   - Create a repo, push files to root (or gh-pages) branch. Enable Pages on repo settings.
4. Install as PWA (browser will prompt install on supported devices).
5. Use: Fill patient Name, Sex, Age/DOB (required), choose images, press "Generate PDF" or "Download PDF".

Notes:
- Date format: DD/MM/YYYY (defaults to today).
- Footer on-screen fixed at bottom; printed footer is placed below left eye image box.
- CSV export is hidden inside About modal.
