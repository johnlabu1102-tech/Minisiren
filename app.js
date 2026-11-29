// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";const firebaseConfig = {
import { ref, push } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";  apiKey: "AIzaSyDXqv3KrHJEedu76VcY7K5NujSZk-EH7h4",
  authDomain: "minisiren-system.firebaseapp.com",
  projectId: "minisiren-system",
  storageBucket: "minisiren-system.firebasestorage.app",
  messagingSenderId: "922977425912",
  appId: "1:922977425912:web:7c4c3769fec302167a1e0d",
  measurementId: "G-CS9L5MVDGF"
};
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);const sendButton = document.getElementById("sendAlert");

sendButton.addEventListener("click", function () {

  const type = document.getElementById("alertType").value;
  const area = document.getElementById("area").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!area || !message) {
    alert("Sila lengkapkan kawasan dan mesej amaran.");
    return;
  }

  const alertBox = document.getElementById("alertBox");

  const warning = document.createElement("div");
  warning.className = "warning";

  const heading = document.createElement("h3");
  heading.textContent = "🚨 AMARAN " + type;

  const location = document.createElement("p");
  location.textContent = "Kawasan: " + area;

  const details = document.createElement("p");
  details.textContent = message;

  const time = document.createElement("small");
  time.textContent = "Masa: " + new Date().toLocaleString("ms-MY");

  warning.append(heading, location, details, time);

  alertBox.replaceChildren(warning);
push(ref(database, "alerts"), {
  type: type,
  area: area,
  message: message,
  time: new Date().toISOString()
});  alert("Amaran simulasi berjaya dipaparkan!");

});
