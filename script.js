const addBtn = document.getElementById("addBtn");
const taskTable = document.getElementById("taskTable");
let tasks = [];
let currentFilter = "all";

document.querySelectorAll(".filterBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filterBtn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderTable();
  });
});

addBtn.addEventListener("click", () => {
  const name = document.getElementById("taskName").value.trim();
  const time = document.getElementById("taskTime").value.trim();
  const place = document.getElementById("taskPlace").value.trim();

  if (!name || !time || !place) {
    alert("Isi semua kolom dulu ya!");
    return;
  }

  tasks.push({ name, time, place, status: "Pending" });
  renderTable();

  document.getElementById("taskName").value = "";
  document.getElementById("taskTime").value = "";
  document.getElementById("taskPlace").value = "";
});

function renderTable() {
  taskTable.innerHTML = "";

  let filteredTasks = tasks;
  if (currentFilter === "pending") {
    filteredTasks = tasks.filter(t => t.status === "Pending");
  } else if (currentFilter === "done") {
    filteredTasks = tasks.filter(t => t.status === "Done");
  }

  if (filteredTasks.length === 0) {
    taskTable.innerHTML = `<tr><td colspan="6">Task not found.</td></tr>`;
    return;
  }

  filteredTasks.forEach((task, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${task.name}</td>
      <td>${formatDateTime(task.time)}</td>
      <td>${task.place}</td>
      <td>${task.status}</td>
      <td>
        <button onclick="toggleStatus(${tasks.indexOf(task)})">✔</button>
        <button onclick="deleteTask(${tasks.indexOf(task)})">❌</button>
      </td>`;
    taskTable.appendChild(row);
  });
}

function formatDateTime(datetimeStr) {
  const d = new Date(datetimeStr);
  return d.toLocaleString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function toggleStatus(i) {
  tasks[i].status = tasks[i].status === "Pending" ? "Done" : "Pending";
  renderTable();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  renderTable();
}
