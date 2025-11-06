<template>
  <footer class="main-footer">
    <div class="footer-container">
      <div class="footer-column">
        <h3>Về chúng tôi</h3>
        <p>MyRestaurant là nơi bạn tìm thấy những món ăn tuyệt vời và dịch vụ chuyên nghiệp.</p>
      </div>
      <div class="footer-column">
        <h3>Liên hệ</h3>
        <ul>
          <li>📍 123 Đường Ăn Uống, Hà Nội</li>
          <li>📞 0123 456 789</li>
          <li>✉️ support@myrestaurant.vn</li>
        </ul>
      </div>
      <div class="footer-column">
        <h3>Theo dõi</h3>
        <ul class="social-icons">
          <li><a href="#">🌐 Facebook</a></li>
          <li><a href="#">🐦 Twitter</a></li>
          <li><a href="#">📷 Instagram</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      © 2025 MyRestaurant. Đã đăng ký bản quyền.
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>

<style scoped>
.main-footer {
  background-color: #1a1a1a;
  color: #ffffff;
  padding: 40px 20px 20px;
  font-size: 14px;
}

.footer-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  max-width: 1200px;
  margin: auto;
}

.footer-column {
  flex: 1;
  min-width: 250px;
  margin-bottom: 20px;
}

.footer-column h3 {
  color: #f9d342;
  margin-bottom: 10px;
  font-size: 18px;
}

.footer-column p,
.footer-column li,
.footer-column a {
  color: #cccccc;
  line-height: 1.6;
  text-decoration: none;
}

.footer-column a:hover {
  color: #f9d342;
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #333;
  color: #888;
  font-size: 13px;
}

.social-icons li {
  list-style: none;
  margin-bottom: 5px;
}
</style>
