const searchInput = document.getElementById('destinationSearch');
const headerSearch = document.getElementById('headerSearch');
const filterButtons = document.querySelectorAll('.filter-button');
const rows = [...document.querySelectorAll('#destinationRows tr')];
const emptyState = document.getElementById('emptyState');
let activeFilter = 'Semua';
function applyFilters() {
const keyword = searchInput.value.trim().toLowerCase();
let visibleCount = 0;
rows.forEach((row) => {
const matchesCategory = activeFilter === 'Semua' || row.dataset.category === activeFilter;
const matchesText = row.textContent.toLowerCase().includes(keyword);
const visible = matchesCategory && matchesText;
row.hidden = !visible;
if (visible) visibleCount++;
});
emptyState.hidden = visibleCount !== 0;
}
searchInput.addEventListener('input', applyFilters);
headerSearch.addEventListener('input', () => {
searchInput.value = headerSearch.value;
applyFilters();
});
filterButtons.forEach((button) => {
button.addEventListener('click', () => {
activeFilter = button.dataset.filter;
filterButtons.forEach((item) => item.classList.toggle('active', item === button));
applyFilters();
});
});
document.getElementById('menuToggle').addEventListener('click', () => {
const nav = document.getElementById('mainNav');
const isOpen = nav.classList.toggle('open');
document.getElementById('menuToggle').setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.main-nav a').forEach((link) => {
link.addEventListener('click', () => {
document.getElementById('mainNav').classList.remove('open');
document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
});
});
document.getElementById('interestForm').addEventListener('submit', (event) => {
event.preventDefault();
const form = event.currentTarget;
const formData = new FormData(form);
const nama = formData.get('nama').trim();
document.getElementById('formMessage').textContent =
`Terima kasih, ${nama}! Pesan kamu berhasil disiapkan.`;
form.reset();
});