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
