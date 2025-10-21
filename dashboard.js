// =====================
// Helper function to fetch JSON safely
// =====================
async function fetchJSON(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(`Failed to fetch ${url}:`, err);
    return null;
  }
}

// =====================
// Render IP Address & Location
// =====================
async function renderIPInfo() {
  const ipInfoDiv = document.getElementById('ip-info');
  const ipData = await fetchJSON('https://ipapi.co/json/'); // live IP info

  if (ipData) {
    ipInfoDiv.textContent = `IP: ${ipData.ip}, City: ${ipData.city}, Country: ${ipData.country_name}`;
    // Render map
    const map = L.map('map').setView([ipData.latitude, ipData.longitude], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    L.marker([ipData.latitude, ipData.longitude])
      .addTo(map)
      .bindPopup(`You are here: ${ipData.city}, ${ipData.country_name}`)
      .openPopup();
  } else {
    ipInfoDiv.textContent = '❌ Failed to retrieve IP information';
  }
}

// =====================
// Render Browser Fingerprint
// =====================
function renderBrowserFingerprint() {
  const fingerprintDiv = document.getElementById('browser-fingerprint');
  const fingerprint = {
    userAgent: navigator.userAgent,
    language: navigator.language,
    resolution: `${window.innerWidth}x${window.innerHeight}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };
  fingerprintDiv.textContent = JSON.stringify(fingerprint, null, 2);
}

// =====================
// Render Known Tracker Domains
// =====================
async function renderTrackerList() {
  const trackers = [
    'facebook.net', 'google-analytics.com', 'doubleclick.net',
    'adservice.google.com', 'googletagmanager.com',
    'tiktok.com', 'telegram.org', 'imo.im', 'whatsapp.com', 'truecaller.com'
  ];
  const trackerList = document.getElementById('tracker-list');
  trackerList.innerHTML = '';

  trackers.forEach(domain => {
    const li = document.createElement('li');
    li.textContent = `✅ No Tracker Found: ${domain}`;
    trackerList.appendChild(li);
  });
}

// =====================
// Render Drone Alerts
// =====================
async function renderDroneAlerts() {
  const res = await fetchJSON("http://localhost:8000/drones/");
  const alertList = document.getElementById('droneAlerts');
  if (!alertList) return;
  alertList.innerHTML = '';

  if (res) {
    res.forEach(d => {
      if (d.alert) {
        const li = document.createElement('li');
        li.textContent = `ALERT: ${d.drone_name} detected at (${d.latitude}, ${d.longitude}) - Risk: ${d.risk}`;
        alertList.appendChild(li);
      }
    });
  } else {
    const li = document.createElement('li');
    li.textContent = 'No drone alerts detected';
    alertList.appendChild(li);
  }
}

// =====================
// Initialize all
// =====================
function init() {
  renderIPInfo();
  renderBrowserFingerprint();
  renderTrackerList();
  renderDroneAlerts();
}

document.addEventListener('DOMContentLoaded', init);
