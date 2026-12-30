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
