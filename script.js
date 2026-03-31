const boto = document.getElementById("ubi");
const map = document.getElementById("map");

boto.addEventListener("click", () => {

  if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition((posicio) => {

      const lat = posicio.coords.latitude;
      const lon = posicio.coords.longitude;

      localStorage.setItem("lat", lat);
      localStorage.setItem("lon", lon);

      const text = document.createElement("p");
      text.textContent = "Estic aquí: " + lat + ", " + lon;

      const link = document.createElement("a");
      link.href = "https://www.google.com/maps?q=" + lat + "," + lon;
      link.textContent = "Veure al mapa";
      link.target = "_blank";

      map.appendChild(text);
      map.appendChild(link);

    }, () => {
      alert("No tinc la teva ubi!");
    });

  } else {
    alert("No puc veure la teva ubi!");
  }

});

window.addEventListener("offline", () => {
  document.body.style.backgroundColor = "green";
});

window.addEventListener("online", () => {
  document.body.style.backgroundColor = "pink";
});
