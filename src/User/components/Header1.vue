<template>
  <div id="fleetcart-store">
    <div class="top-bar">
      <div class="container">
        <span class="welcome-message">Welcome to FleetCart store</span>
        <div class="top-links">
          <a href="#" class="top-link"><i class="fa-solid fa-envelope menu-nav"></i> Contact</a>

          <div class="dropdown">
            <span class="dropdown-trigger"><i class="fa-solid fa-globe menu-nav"></i> English <i class="fa-solid fa-chevron-down"></i></span>
          </div>

          <div class="dropdown">
            <span class="dropdown-trigger"><i class="fa-solid fa-dollar-sign menu-nav"></i> USD <i class="fa-solid fa-chevron-down"></i></span>
          </div>

          <a href="#" class="top-link"><i class="fa-solid fa-user menu-nav"></i> Login / Register</a>
        </div>
      </div>
    </div>

    <header class="header-main">
      <div class="container">
        <div class="logo">
          <div class="logo-icon-wrapper">
              <i class="fa-solid fa-bag-shopping logo-icon"></i>
          </div>
          <span>FleetCart</span>
        </div>

        <div class="search-bar">
          <input type="text" placeholder="Search for products">
          <div class="search-category-dropdown">
            <span>All Categories <i class="fa-solid fa-angle-down"></i></span>
          </div>
          <button class="search-button">
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>

        <div class="utility-icons">
          <a href="#" class="icon-link">
            <i class="fa-solid fa-heart"></i>
            <span class="badge">0</span>
          </a>
          <a href="#" class="icon-link">
            <i class="fa-solid fa-cart-shopping"></i>
            <span class="badge">0</span>
          </a>
        </div>
      </div>
    </header>

    <nav class="navigation-bar">
      <div class="container">
        <button class="all-categories-button">
           ALL CATEGORIES <i class="fa-solid fa-bars menu-icon"></i>
        </button>
        <div class="nav-links">
          <a href="#" class="nav-link">Shop</a>
          <a href="#" class="nav-link">Blog</a>
          <a href="#" class="nav-link">Buy Now!</a>
        </div>
      </div>
    </nav>

    <div class="content-placeholder">
        </div>
  </div>
</template>

<script>
export default {
  name: 'Header1',
  // Giữ nguyên phần script
  data() {
    return {};
  },
};
</script>

<style src="./Header.css"></style>
