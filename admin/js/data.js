// Pencarian real-time dan filter status bekerja bersama
const tableBody = document.querySelector("#participantTable");
const searchInput = document.querySelector("#searchInput");
const statusFilter = document.querySelector("#statusFilter");
const resultCount = document.querySelector("#resultCount");
function updateRows() {
  if (!tableBody || !searchInput || !statusFilter) return;
  const keyword = searchInput.value.toLowerCase().trim();
  const status = statusFilter.value;
  let visible = 0;
  Array.from(tableBody.rows).forEach((row) => {
    const matchesText = row.textContent.toLowerCase().includes(keyword);
    const matchesStatus = status === "Semua" || row.cells[5]?.textContent.trim() === status;
    const show = matchesText && matchesStatus;
    row.hidden = !show;
    if (show) visible += 1;
  });
  resultCount.textContent = `Menampilkan ${visible} dari ${tableBody.rows.length} data peserta.`;
}
if (searchInput && statusFilter) {
  searchInput.addEventListener("input", updateRows);
  statusFilter.addEventListener("change", updateRows);
  updateRows();
}

// Membuat badge status secara aman menggunakan textContent
function statusBadge(status) {
  const badge = document.createElement("span");
  badge.className = "badge " + (status === "Terverifikasi" ? "text-bg-success" : "text-bg-warning");
  badge.textContent = status;
  return badge;
}
function showToast(message) {
  const toastElement = document.querySelector("#successToast");
  const messageElement = document.querySelector("#toastMessage");
  if (toastElement && messageElement && window.bootstrap) {
    messageElement.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastElement).show();
  }
}
function showAlert(message) {
  const alertBox = document.querySelector("#formAlert");
  if (alertBox) {
    alertBox.textContent = message;
    alertBox.classList.remove("d-none");
  }
}

// Modal tambah peserta
const addForm = document.querySelector("#addForm");
if (addForm && tableBody) {
  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const team = document.querySelector("#newTeam").value.trim();
    const leader = document.querySelector("#newLeader").value.trim();
    const category = document.querySelector("#newCategory").value;
    const score = document.querySelector("#newScore").value;
    const alertBox = document.querySelector("#formAlert");
    alertBox.classList.add("d-none");
    const duplicate = Array.from(tableBody.rows).some((row) => row.cells[1].textContent.trim().toLowerCase() === team.toLowerCase());
    if (duplicate) {
      showAlert("Nama tim sudah terdaftar. Gunakan nama tim yang berbeda.");
      return;
    }
    if (!team || !leader || !category || score === "") {
      showAlert("Semua kolom wajib diisi.");
      return;
    }
    const row = tableBody.insertRow();
    const number = tableBody.rows.length;
    [number, team, leader, category, score].forEach((value) => {
      const cell = row.insertCell();
      cell.textContent = value;
    });
    const statusCell = row.insertCell();
    statusCell.appendChild(statusBadge("Menunggu"));
    const actionCell = row.insertCell();
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn btn-sm btn-outline-danger";
    deleteButton.textContent = "Hapus";
    deleteButton.setAttribute("data-bs-toggle", "modal");
    deleteButton.setAttribute("data-bs-target", "#deleteModal");
    deleteButton.setAttribute("data-team", team);
    actionCell.appendChild(deleteButton);
    bootstrap.Modal.getOrCreateInstance(document.querySelector("#addModal")).hide();
    addForm.reset();
    updateRows();
    showToast("Data peserta berhasil ditambahkan.");
  });
}

// event.relatedTarget dipakai untuk mengambil nama tim dari tombol pemicu modal
let selectedRow = null;
const deleteModal = document.querySelector("#deleteModal");
if (deleteModal) {
  deleteModal.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    selectedRow = trigger ? trigger.closest("tr") : null;
    const teamName = trigger?.getAttribute("data-team") || "";
    document.querySelector("#deleteTeamName").textContent = teamName;
  });
}
const confirmDelete = document.querySelector("#confirmDelete");
if (confirmDelete) {
  confirmDelete.addEventListener("click", () => {
    if (selectedRow) {
      selectedRow.remove();
      selectedRow = null;
      updateRows();
      showToast("Data peserta berhasil dihapus.");
    }
    bootstrap.Modal.getOrCreateInstance(deleteModal).hide();
  });
}