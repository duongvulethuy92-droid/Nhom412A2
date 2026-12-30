// Xử lý khi người dùng bấm nút gửi ở trang góp ý
function guiGopY(event) {
  event.preventDefault();

  var ten = document.getElementById("hoten").value.trim();
  var thongBao = document.getElementById("thong-bao");

  if (ten === "") {
    alert("Vui lòng nhập họ và tên của bạn!");
    return;
  }

  alert("Cảm ơn " + ten + " đã gửi góp ý!");
  thongBao.innerText = "Đã gửi góp ý thành công. Cảm ơn bạn " + ten + "!";
  document.getElementById("form-gopy").reset();
}

// Tạo 1 nốt nhạc rơi tự động từ trên đỉnh màn hình xuống
function taoMotNotNhac() {
  var danhSachNot = ["♪", "♫", "♬", "♩"];
  var danhSachMau = ["#8b261d", "#e0a82e", "#b83327", "#c9851e"];

  var notNhac = document.createElement("span");
  notNhac.className = "not-nhac-roi";
  notNhac.innerText = danhSachNot[Math.floor(Math.random() * danhSachNot.length)];

  // Vị trí ngang ngẫu nhiên từ 2% đến 96% chiều rộng màn hình
  var viTriNgang = 2 + Math.random() * 94;
  // Thời gian rơi từ 5.5 đến 8.5 giây cho dịu mắt
  var thoiGianRoi = 5.5 + Math.random() * 3;
  // Độ lệch nhẹ theo chiều ngang khi rơi
  var gioNgang = Math.round((Math.random() - 0.5) * 90) + "px";

  notNhac.style.left = viTriNgang + "vw";
  notNhac.style.fontSize = (16 + Math.floor(Math.random() * 12)) + "px";
  notNhac.style.color = danhSachMau[Math.floor(Math.random() * danhSachMau.length)];
  notNhac.style.animationDuration = thoiGianRoi + "s";
  notNhac.style.setProperty("--gio-ngang", gioNgang);

  document.body.appendChild(notNhac);

  // Xóa nốt nhạc sau khi rơi hết màn hình để trang web chạy nhẹ
  setTimeout(function () {
    notNhac.remove();
  }, thoiGianRoi * 1000 + 200);
}

// Tự động cho nốt nhạc rơi từ trên xuống khi mở trang web
document.addEventListener("DOMContentLoaded", function () {
  // Tạo sẵn vài nốt đầu tiên để vừa mở trang đã thấy hiệu ứng
  for (var i = 0; i < 4; i++) {
    setTimeout(taoMotNotNhac, i * 350);
  }

  // Tiếp tục thả nốt nhạc mới đều đặn mỗi 0.7 giây
  setInterval(taoMotNotNhac, 700);
});
