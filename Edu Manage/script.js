// Data awal (JSON/Array) sesuai rancangan tanpa database
const defaultMahasiswa = [
    { nim: "103012300497", nama: "Muhammad Panji Pratama", prodi: "S1 Informatika", angkatan: 2023 },
    { nim: "103012300267", nama: "Samuel Nathan Widyanto", prodi: "S1 Informatika", angkatan: 2023 },
    { nim: "103012300110", nama: "Yohanes C.L Parengkuan", prodi: "S1 Informatika", angkatan: 2023 },
    { nim: "103012330440", nama: "Danish Wahyu Ibrahim", prodi: "S1 Informatika", angkatan: 2023 }
];

const defaultMatkul = [
    { kode: "IF101", nama: "Algoritma Pemrograman", sks: 3, semester: 1 },
    { kode: "IF202", nama: "Struktur Data", sks: 3, semester: 2 },
    { kode: "IF301", nama: "Basis Data", sks: 3, semester: 3 }
];

const defaultNilai = [
    { nim: "103012300497", kodeMk: "IF101", angka: 92 },
    { nim: "103012300267", kodeMk: "IF202", angka: 88 }
];

// Inisialisasi penyimpanan lokal (JSON)
function getData(key, fallback) {
    const saved = localStorage.getItem(key);
    if (!saved) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return fallback;
    }
    return JSON.parse(saved);
}

function setData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Login sederhana
function handleLogin(e) {
    e.preventDefault();
    window.location.href = "dashboard.html";
}

// Modal helpers
function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}

// --- DASHBOARD ---
function updateDashboard() {
    const elMhs = document.getElementById("statMahasiswa");
    if (!elMhs) return;
    elMhs.textContent = getData("edu_mhs", defaultMahasiswa).length;
    document.getElementById("statMatkul").textContent = getData("edu_mk", defaultMatkul).length;
    document.getElementById("statNilai").textContent = getData("edu_nilai", defaultNilai).length;
}

// --- CRUD MAHASISWA ---
function renderMahasiswa() {
    const tbody = document.getElementById("tableMahasiswa");
    if (!tbody) return;

    const list = getData("edu_mhs", defaultMahasiswa);
    const keyword = (document.getElementById("searchMahasiswa")?.value || "").toLowerCase();

    tbody.innerHTML = "";
    list.forEach((mhs, index) => {
        if (mhs.nim.toLowerCase().includes(keyword) || mhs.nama.toLowerCase().includes(keyword)) {
            tbody.innerHTML += `
                <tr>
                    <td><span class="badge-code">${mhs.nim}</span></td>
                    <td><strong>${mhs.nama}</strong></td>
                    <td>${mhs.prodi}</td>
                    <td>${mhs.angkatan}</td>
                    <td>
                        <button class="btn btn-sm btn-edit" onclick="editMahasiswa(${index})">Edit</button>
                        <button class="btn btn-sm btn-delete" onclick="deleteMahasiswa(${index})">Hapus</button>
                    </td>
                </tr>
            `;
        }
    });
}

function openModalMahasiswa() {
    document.getElementById("modalMhsTitle").textContent = "Tambah Mahasiswa";
    document.getElementById("editMhsIndex").value = -1;
    document.getElementById("mhsNim").value = "";
    document.getElementById("mhsNama").value = "";
    document.getElementById("modalMahasiswa").classList.add("show");
}

function editMahasiswa(index) {
    const list = getData("edu_mhs", defaultMahasiswa);
    const mhs = list[index];
    document.getElementById("modalMhsTitle").textContent = "Edit Mahasiswa";
    document.getElementById("editMhsIndex").value = index;
    document.getElementById("mhsNim").value = mhs.nim;
    document.getElementById("mhsNama").value = mhs.nama;
    document.getElementById("mhsProdi").value = mhs.prodi;
    document.getElementById("mhsAngkatan").value = mhs.angkatan;
    document.getElementById("modalMahasiswa").classList.add("show");
}

function saveMahasiswa(e) {
    e.preventDefault();
    const list = getData("edu_mhs", defaultMahasiswa);
    const index = parseInt(document.getElementById("editMhsIndex").value);
    const item = {
        nim: document.getElementById("mhsNim").value,
        nama: document.getElementById("mhsNama").value,
        prodi: document.getElementById("mhsProdi").value,
        angkatan: parseInt(document.getElementById("mhsAngkatan").value)
    };

    if (index === -1) list.push(item);
    else list[index] = item;

    setData("edu_mhs", list);
    closeModal("modalMahasiswa");
    renderMahasiswa();
}

function deleteMahasiswa(index) {
    if (!confirm("Hapus data mahasiswa ini?")) return;
    const list = getData("edu_mhs", defaultMahasiswa);
    list.splice(index, 1);
    setData("edu_mhs", list);
    renderMahasiswa();
}

// --- CRUD MATA KULIAH ---
function renderMatkul() {
    const tbody = document.getElementById("tableMatkul");
    if (!tbody) return;

    const list = getData("edu_mk", defaultMatkul);
    tbody.innerHTML = "";
    list.forEach((mk, index) => {
        tbody.innerHTML += `
            <tr>
                <td><span class="badge-code">${mk.kode}</span></td>
                <td><strong>${mk.nama}</strong></td>
                <td>${mk.sks} SKS</td>
                <td>${mk.semester}</td>
                <td>
                    <button class="btn btn-sm btn-edit" onclick="editMatkul(${index})">Edit</button>
                    <button class="btn btn-sm btn-delete" onclick="deleteMatkul(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function openModalMatkul() {
    document.getElementById("modalMkTitle").textContent = "Tambah Mata Kuliah";
    document.getElementById("editMkIndex").value = -1;
    document.getElementById("mkKode").value = "";
    document.getElementById("mkNama").value = "";
    document.getElementById("modalMatkul").classList.add("show");
}

function editMatkul(index) {
    const list = getData("edu_mk", defaultMatkul);
    const mk = list[index];
    document.getElementById("modalMkTitle").textContent = "Edit Mata Kuliah";
    document.getElementById("editMkIndex").value = index;
    document.getElementById("mkKode").value = mk.kode;
    document.getElementById("mkNama").value = mk.nama;
    document.getElementById("mkSks").value = mk.sks;
    document.getElementById("mkSemester").value = mk.semester;
    document.getElementById("modalMatkul").classList.add("show");
}

function saveMatkul(e) {
    e.preventDefault();
    const list = getData("edu_mk", defaultMatkul);
    const index = parseInt(document.getElementById("editMkIndex").value);
    const item = {
        kode: document.getElementById("mkKode").value,
        nama: document.getElementById("mkNama").value,
        sks: parseInt(document.getElementById("mkSks").value),
        semester: parseInt(document.getElementById("mkSemester").value)
    };

    if (index === -1) list.push(item);
    else list[index] = item;

    setData("edu_mk", list);
    closeModal("modalMatkul");
    renderMatkul();
}

function deleteMatkul(index) {
    if (!confirm("Hapus mata kuliah ini?")) return;
    const list = getData("edu_mk", defaultMatkul);
    list.splice(index, 1);
    setData("edu_mk", list);
    renderMatkul();
}

// --- CRUD NILAI ---
function getIndeks(angka) {
    if (angka >= 80) return "A";
    if (angka >= 70) return "AB";
    if (angka >= 65) return "B";
    if (angka >= 60) return "BC";
    if (angka >= 50) return "C";
    return "D";
}

function renderNilai() {
    const tbody = document.getElementById("tableNilai");
    if (!tbody) return;

    const listNilai = getData("edu_nilai", defaultNilai);
    const listMhs = getData("edu_mhs", defaultMahasiswa);
    const listMk = getData("edu_mk", defaultMatkul);

    tbody.innerHTML = "";
    listNilai.forEach((n, index) => {
        const mhs = listMhs.find(m => m.nim === n.nim) || { nama: "Tidak Diketahui" };
        const mk = listMk.find(k => k.kode === n.kodeMk) || { nama: n.kodeMk };
        tbody.innerHTML += `
            <tr>
                <td><span class="badge-code">${n.nim}</span></td>
                <td><strong>${mhs.nama}</strong></td>
                <td>${mk.nama}</td>
                <td>${n.angka}</td>
                <td><strong>${getIndeks(n.angka)}</strong></td>
                <td>
                    <button class="btn btn-sm btn-edit" onclick="editNilai(${index})">Edit</button>
                    <button class="btn btn-sm btn-delete" onclick="deleteNilai(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function populateNilaiDropdowns() {
    const selMhs = document.getElementById("nilaiMhs");
    const selMk = document.getElementById("nilaiMk");
    if (!selMhs || !selMk) return;

    const listMhs = getData("edu_mhs", defaultMahasiswa);
    const listMk = getData("edu_mk", defaultMatkul);

    selMhs.innerHTML = listMhs.map(m => `<option value="${m.nim}">${m.nim} - ${m.nama}</option>`).join("");
    selMk.innerHTML = listMk.map(k => `<option value="${k.kode}">${k.kode} - ${k.nama}</option>`).join("");
}

function openModalNilai() {
    populateNilaiDropdowns();
    document.getElementById("modalNilaiTitle").textContent = "Input Nilai Mahasiswa";
    document.getElementById("editNilaiIndex").value = -1;
    document.getElementById("nilaiAngka").value = "";
    document.getElementById("modalNilai").classList.add("show");
}

function editNilai(index) {
    populateNilaiDropdowns();
    const list = getData("edu_nilai", defaultNilai);
    const n = list[index];
    document.getElementById("modalNilaiTitle").textContent = "Edit Nilai Mahasiswa";
    document.getElementById("editNilaiIndex").value = index;
    document.getElementById("nilaiMhs").value = n.nim;
    document.getElementById("nilaiMk").value = n.kodeMk;
    document.getElementById("nilaiAngka").value = n.angka;
    document.getElementById("modalNilai").classList.add("show");
}

function saveNilai(e) {
    e.preventDefault();
    const list = getData("edu_nilai", defaultNilai);
    const index = parseInt(document.getElementById("editNilaiIndex").value);
    const item = {
        nim: document.getElementById("nilaiMhs").value,
        kodeMk: document.getElementById("nilaiMk").value,
        angka: parseInt(document.getElementById("nilaiAngka").value)
    };

    if (index === -1) list.push(item);
    else list[index] = item;

    setData("edu_nilai", list);
    closeModal("modalNilai");
    renderNilai();
}

function deleteNilai(index) {
    if (!confirm("Hapus data nilai ini?")) return;
    const list = getData("edu_nilai", defaultNilai);
    list.splice(index, 1);
    setData("edu_nilai", list);
    renderNilai();
}

document.addEventListener("DOMContentLoaded", () => {
    updateDashboard();
    renderMahasiswa();
    renderMatkul();
    renderNilai();
});