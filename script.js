let currentRole = "";

// Dữ liệu mẫu cơ bản
let listMonHoc = [
    { ma: "IT01", ten: "Nhập môn lập trình", tinChi: 3, tienQuyet: "IT01", tiet: 45, loai: "Bắt buộc" },
    { ma: "IT02", ten: "Kỹ thuật lập trình", tinChi: 3, tienQuyet: "Không", tiet: 45, loai: "Bắt buộc" },
    { ma: "IT03", ten: "Cấu trúc dữ liệu", tinChi: 3, tienQuyet: "IT02", tiet: 45, loai: "Bắt buộc" },
    { ma: "IT04", ten: "Công nghệ phần mềm", tinChi: 3, tienQuyet: "Không", tiet: 45, loai: "Bắt buộc" }
];

let listSinhVien = [
    { mssv: "DHS2301293", hoTen: "Nguyễn Văn A", ngaySinh: "01/01/2007", khoa: "CNTT", tinhTrang: "Đang học" },
    { mssv: "DHS2301299", hoTen: "Trần Văn B", ngaySinh: "02/03/2006", khoa: "CNTP", tinhTrang: "Đang học" },
    { mssv: "DHS2301305", hoTen: "Đặng Văn C", ngaySinh: "02/03/2005", khoa: "CNTT", tinhTrang: "Đang học" },
    { mssv: "DHS2301412", hoTen: "Phạm Văn D", ngaySinh: "08/04/2004", khoa: "CNTT", tinhTrang: "Đang học" }
];

document.addEventListener("DOMContentLoaded", () => {
    renderMonHoc(listMonHoc);
    renderSinhVien(listSinhVien);
});

/* ================= LOGIC CHUYỂN MÀN HÌNH ĐĂNG NHẬP ================= */

function navigateToLogin(role) {
    currentRole = role;
    document.getElementById('role-selection').classList.remove('active');
    document.getElementById('login-section').classList.add('active');
    
    document.getElementById('role-subtitle').textContent = `Dành cho ${role.toLowerCase()}`;
    const label = document.getElementById('input-label');
    if(role === 'Sinh viên') {
        label.textContent = "Mã số sinh viên";
    } else if(role === 'Giảng viên') {
        label.textContent = "Mã số giảng viên";
    } else {
        label.textContent = "Tài khoản Admin";
    }
}

function backToRoles() {
    document.getElementById('login-section').classList.remove('active');
    document.getElementById('role-selection').classList.add('active');
}

/**
 * Xử lý Đăng nhập chính xác bằng Event của Form
 */
function handleLogin(event) {
    // Chặn hành vi tải lại trang mặc định của Form
    if (event) event.preventDefault(); 
    
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    const usernameVal = usernameInput.value.trim();
    const passwordVal = passwordInput.value.trim();
    
    // Bắt buộc điền thông tin (Kiểm tra thêm bằng JS)
    if (usernameVal === "" || passwordVal === "") {
        alert("Vui lòng nhập đầy đủ Tài khoản và Mật khẩu!");
        return; 
    }
    
    const authWrapper = document.getElementById('auth-wrapper');
    const dashboardWrapper = document.getElementById('dashboard-wrapper');
    
    if (authWrapper && dashboardWrapper) {
        authWrapper.style.display = 'none'; // Ẩn hoàn toàn khung đăng nhập
        dashboardWrapper.style.display = 'flex'; // Hiển thị dashboard chính
        
        // Hiển thị tên vai trò lên góc phải màn hình
        document.getElementById('display-user-role').textContent = currentRole || "Admin";
        
        // VÀO TRANG TRA CỨU THÔNG TIN TRƯỚC TIÊN
        switchTab('sinhvien');
        
        // Reset sạch form để dùng cho lần sau
        usernameInput.value = "";
        passwordInput.value = "";
    }
}

function handleLogout() {
    document.getElementById('dashboard-wrapper').style.display = 'none';
    document.getElementById('auth-wrapper').style.display = 'block';
    backToRoles();
}

/* ================= LOGIC ĐIỀU KHIỂN HỆ THỐNG (DASHBOARD) ================= */

function switchTab(tabName) {
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    document.getElementById("global-search").value = ""; 

    const breadcrumbs = document.getElementById("breadcrumbs");

    if (tabName === 'sinhvien') {
        document.getElementById('section-sinhvien').classList.add('active');
        document.getElementById('menu-sinhvien').classList.add('active');
        breadcrumbs.textContent = "STU Portal / Sinh viên / Tra cứu thông tin";
        renderSinhVien(listSinhVien);
    } else if (tabName === 'monhoc') {
        document.getElementById('section-monhoc').classList.add('active');
        document.getElementById('menu-monhoc').classList.add('active');
        breadcrumbs.textContent = "STU Portal / Quản lý danh mục / Môn học";
        renderMonHoc(listMonHoc);
    }
}

function renderMonHoc(data) {
    const tbody = document.getElementById("tbody-monhoc");
    if (!tbody) return;
    tbody.innerHTML = "";
    data.forEach(item => {
        tbody.innerHTML += `
            <tr>
                <td>🔹 ${item.ma}</td>
                <td><strong>${item.ten}</strong></td>
                <td>${item.tinChi}</td>
                <td>${item.tienQuyet}</td>
                <td>${item.tiet}</td>
                <td style="color: #ef4444;">${item.loai}</td>
                <td style="text-align: center;">
                    <button class="btn-danger" onclick="deleteMonHoc('${item.ma}')">Xóa</button>
                </td>
            </tr>
        `;
    });
    document.getElementById("count-monhoc").textContent = `Tổng cộng ${data.length} môn học`;
}

function renderSinhVien(data) {
    const tbody = document.getElementById("tbody-sinhvien");
    if (!tbody) return;
    tbody.innerHTML = "";
    data.forEach(item => {
        tbody.innerHTML += `
            <tr>
                <td>🔹 ${item.mssv}</td>
                <td>${item.hoTen}</td>
                <td>${item.ngaySinh}</td>
                <td><span class="badge" style="background:#f3f4f6; color:#374151">${item.khoa}</span></td>
                <td><span class="badge badge-success">${item.tinhTrang}</span></td>
                <td style="text-align: center; cursor:pointer;" onclick="alert('Xem chi tiết SV: ${item.hoTen}')">👁️</td>
            </tr>
        `;
    });
    document.getElementById("count-sinhvien").textContent = `Kết quả tìm kiếm: ${data.length} sinh viên`;
}

function openAddSubjectModal() {
    const ma = prompt("Nhập mã môn học mới:");
    if (!ma) return;
    const ten = prompt("Nhập tên môn học:");
    if (!ten) return;
    listMonHoc.push({ ma: ma.toUpperCase(), ten: ten, tinChi: 3, tienQuyet: "Không", tiet: 45, loai: "Bắt buộc" });
    renderMonHoc(listMonHoc);
}

function deleteMonHoc(maMon) {
    if (confirm(`Bạn chắc chắn muốn xóa môn ${maMon}?`)) {
        listMonHoc = listMonHoc.filter(item => item.ma !== maMon);
        renderMonHoc(listMonHoc);
    }
}

function handleGlobalSearch() {
    const keyword = document.getElementById("global-search").value.toLowerCase().trim();
    const isMonHocActive = document.getElementById("section-monhoc").classList.contains("active");

    if (isMonHocActive) {
        const filtered = listMonHoc.filter(item => item.ma.toLowerCase().includes(keyword) || item.ten.toLowerCase().includes(keyword));
        renderMonHoc(filtered);
    } else {
        const filtered = listSinhVien.filter(item => item.mssv.toLowerCase().includes(keyword) || item.hoTen.toLowerCase().includes(keyword));
        renderSinhVien(filtered);
    }
}

function filterByKhoa() {
    const selectedKhoa = document.getElementById("filter-khoa").value;
    if (selectedKhoa === "all") {
        renderSinhVien(listSinhVien);
    } else {
        const filtered = listSinhVien.filter(item => item.khoa === selectedKhoa);
        renderSinhVien(filtered);
    }
}