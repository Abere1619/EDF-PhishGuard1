# Digital Activity Watcher

🌐 **Detect who may be monitoring your digital activity using browser-based analysis.**

---

## Overview

This project is a simple web tool that analyzes what data your browser leaks and detects potential trackers monitoring your internet activity. It also performs checks like DNS leak simulation and HTTPS security validation, and displays your approximate location on a map.

---

## Features

- **IP Address & Location:** Detect your public IP and geographical location.
- **Browser Fingerprint:** Gather browser details like user agent, language, screen resolution, and timezone.
- **Known Tracker Domains:** Checks if common tracking domains (Google Analytics, Facebook, etc.) are reachable.
- **DNS Leak Simulation:** Tests if DNS over HTTPS is supported to prevent DNS leaks.
- **HTTPS / MITM Check:** Verifies if your connection is secure (HTTPS) or not.
- **Location Map:** Visual representation of your detected location using OpenStreetMap.

---

## How to Use

1. Open the `index.html` file in any modern web browser.
2. The tool will automatically perform all checks and display results on the page.
3. Review the summary section for a quick overview of your digital activity exposure.
4. Share the URL if deployed online to help others check their activity leakage.

---

## Deployment

To deploy this project on GitHub Pages:

1. Go to your repository’s **Settings > Pages**.
2. Under **Source**, select the `main` branch and root directory (`/`).
3. Save and wait a few minutes.
4. Access your site at `https://<your-github-username>.github.io/digital-activity-watcher/`.

---

## Contribution

Feel free to submit issues or pull requests to improve this project!

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Author

Developed by Abere1619  
GitHub: [https://github.com/Abere1619](https://github.com/Abere1619)

---

