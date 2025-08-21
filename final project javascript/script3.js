async function geocode(name) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=ar`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.results && data.results.length > 0) {
    return {
      latitude: data.results[0].latitude,
      longitude: data.results[0].longitude
    };
  } else {
    throw new Error("الموقع غير معروف");
  }
}

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m`;
  const res = await fetch(url);
  const data = await res.json();
  return {
    temperature: data.current_weather.temperature,
    weathercode: data.current_weather.weathercode,
    humidity: data.hourly.relativehumidity_2m[0]
  };
}

document.getElementById('searchBtn').addEventListener('click', async () => {
  const name = document.getElementById('locationInput').value.trim();
  const resultDiv = document.getElementById('weatherResult');
  if (!name) return;
  resultDiv.textContent = " جاري التحميل...";
  try {
    const { latitude, longitude } = await geocode(name);
    const weather = await fetchWeather(latitude, longitude);
    resultDiv.innerHTML = `
      <p>🌡️ درجة الحرارة: <b>${weather.temperature}°C</b></p>
      <p>☁️ وصف الطقس (كود): ${weather.weathercode}</p>
      <p>💧 الرطوبة: ${weather.humidity}%</p>
    `;
  } catch (err) {
    resultDiv.textContent = " خطأ: " + err.message;
  }
});
