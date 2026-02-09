// ================= JAM REALTIME =================
function updateClock() {
  const now = new Date();

  let h = now.getHours().toString().padStart(2, "0");
  let m = now.getMinutes().toString().padStart(2, "0");
  let s = now.getSeconds().toString().padStart(2, "0");

  document.getElementById("clock").innerText = `${h} : ${m} : ${s}`;
}

setInterval(updateClock, 1000);
updateClock();

// ================= TODO LIST =================

// bikin task reusable
function createTask(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.style.marginLeft = "10px";

  delBtn.onclick = function () {
    li.remove();
    saveTasks();
  };

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);
}

// tambah task
function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value;

  if (taskText === "") return;

  createTask(taskText);
  saveTasks();
  input.value = "";
}

// simpan ke localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    tasks.push(li.firstChild.textContent);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// load saat web dibuka
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach((task) => createTask(task));
}

loadTasks();

// ================= FOCUS TIMER =================
let time = 25 * 60;
let timerInterval = null;

function startTimer() {
  if (timerInterval !== null) return;

  timerInterval = setInterval(() => {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    minutes = minutes.toString().padStart(2, "0");
    seconds = seconds.toString().padStart(2, "0");

    document.getElementById("timer").innerText = `${minutes}:${seconds}`;

    time--;

    if (time < 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Waktu fokus selesai 🔥");
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  time = 25 * 60;
  document.getElementById("timer").innerText = "25:00";
}

// ================= MOTIVASI =================
const quotes = [
  "Jangan menunda apa yang bisa kamu lakukan sekarang 💪",
  "Kerja keras hari ini, hasil gemilang besok ✨",
  "Fokus dan konsistensi kunci kesuksesan 🔥",
  "Belajar bukan untuk lulus, tapi untuk menang 🏆",
  "Setiap langkah kecil membawa perubahan besar 🚀",
  "Semangat! Semangat! Semangat! 🚀🚀🚀",
  "Jangan tidur siang, kayak nak kecil ajaaa 🗿(canda uyy)",
  "Semangat calon Orang sukses",
];

function randomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[index];
}

// ================= DARK MODE =================
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}
