//Damayanthi work
document.addEventListener("DOMContentLoaded", function () {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Set initial placeholders
  function setPlaceholders() {
    //khizar work
    setText("insideT", "--°C");
    setText("outsideT", "--°C");
    //Mahdi work
    setText("insideH", "--%");
    setText("outsideH", "--%");
    //Damayanthi work
    setText("pressure", "---- hPa");
    setText("timestamp", "Last updated: --:--");
  }

  // ✅ Call this later once Azure endpoint is ready
  //async function fetchWeatherData() {
   // try {
      //const response = await fetch("https://YOUR-AZURE-ENDPOINT/api/weather/joensuu");
      //const data = await response.json();

     // setText("insideT", `${data.inside_temp}°C`);
     // setText("outsideT", `${data.outside_temp}°C`);
      //setText("insideH", `${data.inside_humidity}%`);
      //setText("outsideH", `${data.outside_humidity}%`);
      //setText("pressure", `${data.pressure} hPa`);

     // const now = new Date();
     // setText("timestamp", "Last updated: " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    //} catch (error) {
     // console.error("Error fetching data:", error);
      // If fetch fails, keep placeholders
      //setPlaceholders();
    //}
  //}

  // Initialize
  setPlaceholders();

  // Uncomment this once your Azure API is live
  // fetchWeatherData();
  // setInterval(fetchWeatherData, 5 * 60 * 1000); // refresh every 5 minutes
});
