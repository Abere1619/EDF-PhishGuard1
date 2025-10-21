
async function renderTrackerHistory() {
  const res = await fetch("http://localhost:8000/tracker-history/");
  const data = await res.json();

  const labels = [...new Set(data.map(d => d.date))];
  const trackers = [...new Set(data.map(d => d.tracker))];

  const datasets = trackers.map((tracker, i) => ({
    label: tracker,
    data: labels.map(date => {
      const record = data.find(d => d.date === date && d.tracker === tracker);
      return record ? record.count : 0;
    }),
    borderColor: `hsl(${i*60}, 70%, 50%)`,
    fill: false,
    tension: 0.3
  }));

  const ctx = document.getElementById('trackerHistoryChart').getContext('2d');
  new Chart(ctx, { type: 'line', data: { labels, datasets }, options: { responsive: true } });
}

async function renderDroneAlerts() {
  const res = await fetch("http://localhost:8000/drones/");
  const drones = await res.json();

  const alertList = document.getElementById('droneAlerts');
  alertList.innerHTML = '';
  drones.forEach(d => {
    if (d.alert) {
      const li = document.createElement('li');
      li.textContent = `ALERT: ${d.drone_name} detected at (${d.latitude}, ${d.longitude}) - Risk: ${d.risk}`;
      li.style.color = 'red';
      alertList.appendChild(li);
    }
  });
}

// Run all
renderTrackerHistory();
renderDroneAlerts();
