<template>
  <div id="app" class="app-container">

    




    <nav class="navbar">
      <div class="navbar-content">
        <router-link to="/" class="navbar-brand">
          <span class="brand-icon"><img src="https://th.bing.com/th/id/OIP.xND1Cq2Dk51KI-RSIkcgNAHaGV?w=218&h=186&c=7&r=0&o=7&pid=1.7&rm=3"></span>
          <div class="brand-text">
          <h1>Mt. Kenya Milk</h1>
        
        </div>
        </router-link>
        
        <button 
          class="menu-toggle" 
          :class="{ active: menuOpen }"
          @click="menuOpen = !menuOpen"
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <div class="nav-menu" :class="{ open: menuOpen }">
          <router-link 
            to="/" 
            class="nav-link"
            @click="menuOpen = false"
          >
            Home
          </router-link>
          <router-link 
            to="/products" 
            class="nav-link"
            @click="menuOpen = false"
          >
            Products
          </router-link>
          <div class="nav-dropdown" @mouseleave="moreOpen = false">
            <button
              class="nav-link dropdown-toggle"
              type="button"
              @click="moreOpen = !moreOpen"
              @blur="setMoreClosed"
              :aria-expanded="moreOpen.toString()"
            >
              More
            </button>
            <div class="dropdown-menu" :class="{ open: moreOpen }">
              <router-link to="/about" class="dropdown-link" @click="closeNav()">About Us</router-link>
              <router-link to="/contact" class="dropdown-link" @click="closeNav()">Contact Us</router-link>
              <router-link to="/food-safety" class="dropdown-link" @click="closeNav()">Food Safety Policy</router-link>
            </div>
          </div>
          <router-link 
            to="/blog" 
            class="nav-link"
            @click="menuOpen = false"
          >
            Blog
          </router-link>
        </div>
      </div>
    </nav>

    
    



    <main class="main-content">
      <router-view />
    </main>


    


    


    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h4>Mt. Kenya Milk</h4>
          <p>Premium dairy products from Kenya's highest peaks</p>
        </div>
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/products">Products</router-link></li>
            <li><router-link to="/about">About</router-link></li>
            <li><router-link to="/contact">Contact</router-link></li>
            <li><router-link to="/food-safety">Food Safety Policy</router-link></li>
            <li><router-link to="/blog">Blog</router-link></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Follow Us</h4>
          <div class="social-icons">
            <a href="https://facebook.com/MountKenyaMilkOfficial" target="_blank" rel="noopener">f</a>
            <a href="https://twitter.com/mountkenyamilk" target="_blank" rel="noopener">𝕏</a>
            <a href="https://instagram.com/mountkenyamilk" target="_blank" rel="noopener">📷</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 Mt. Kenya Milk. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const menuOpen = ref(false);
const moreOpen = ref(false);

function closeNav() {
  menuOpen.value = false;
  moreOpen.value = false;
}

function setMoreClosed() {
  window.setTimeout(() => {
    moreOpen.value = false;
  }, 150);
}
</script>

<style scoped>
  .brand-text {
    font-size: clamp(1rem, 2vw, 1.3rem);
    font-weight: bold;
    color: var(--primary-blue);
  }



.app-container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-background);
  color: var(--color-text);
}




.navbar {
  position: sticky;
  top: 0;
  width: 100%;
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  z-index: 100;
}

.navbar-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: clamp(0.8rem, 2vw, 1.5rem);
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--primary-blue);
  font-weight: bold;
  font-size: clamp(1rem, 2vw, 1.3rem);
  transition: 0.3s ease;
  white-space: nowrap;
}

.navbar-brand:active {
  transform: scale(0.95);
}

@media (hover: hover) {
  .navbar-brand:hover {
    color: var(--light-blue);
  }
}

.brand-icon {
  font-size: clamp(1.5rem, 3vw, 2rem);
  
  width: 5rem;
  border: 5px solid var(--primary-blue);
}





.menu-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  gap: 0.4rem;
}

.menu-toggle span {
  width: 25px;
  height: 3px;
  background: var(--primary-blue);
  border-radius: 2px;
  transition: 0.3s ease;
}

.menu-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(10px, 10px);
}

.menu-toggle.active span:nth-child(2) {
  opacity: 0;
}

.menu-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
}

/* Navigation Menu */
.nav-menu {
  display: flex;
  gap: clamp(1rem, 2vw, 2rem);
  align-items: center;
}

.nav-dropdown {
  position: relative;
}

.dropdown-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font: inherit;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  min-width: 220px;
  padding: 0.75rem 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 18px 40px rgba(0,0,0,0.12);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease;
  z-index: 10;
}

.dropdown-menu.open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-link {
  display: block;
  padding: 0.75rem 1rem;
  color: var(--primary-blue);
  text-decoration: none;
  font-size: clamp(0.9rem, 1.5vw, 1rem);
}

.dropdown-link:hover {
  background: var(--bg-light);
}

.nav-link {
  text-decoration: none;
  color: var(--primary-blue);
  font-weight: 500;
  font-size: clamp(0.9rem, 1.5vw, 1rem);
  transition: 0.3s ease;
  padding: 0.5rem 0;
  border-bottom: 2px solid transparent;
}

.nav-link:active {
  opacity: 0.7;
}

@media (hover: hover) {
  .nav-link:hover {
    color: var(--light-blue);
    border-bottom-color: var(--light-blue);
  }
}

.nav-link.router-link-active {
  color: var(--light-blue);
  border-bottom-color: var(--light-blue);
}

/* Mobile Menu */
@media (max-width: 768px) {
  .menu-toggle {
    display: flex;
  }

  .nav-menu {
    position: fixed;
    left: 0;
    top: 60px;
    width: 100%;
    flex-direction: column;
    gap: 0;
    background: white;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
    box-shadow: 0 5px 10px rgba(0,0,0,0.1);
    align-items: stretch;
  }

  .nav-menu.open {
    max-height: 400px;
  }

  .nav-link,
  .dropdown-toggle {
    width: 100%;
    padding: 1rem;
    border: none;
    border-bottom: 1px solid #eee;
    text-align: left;
  }

  .dropdown-menu {
    position: static;
    transform: none;
    opacity: 1;
    visibility: visible;
    box-shadow: none;
    background: none;
    padding: 0;
  }

  .dropdown-link {
    padding: 1rem 1.25rem;
  }
}

/* Main Content */
.main-content {
  flex: 1;
  width: 100%;

/* background-color: #eee; */


}


/* Footer */
.footer {
  width: 100%;
  background: var(--primary-blue);
  color: white;
  margin-top: clamp(2rem, 5vw, 4rem);
  /* max-height: 200px; */
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3rem);
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 4vw, 3rem);
  width: 100%;
  box-sizing: border-box;
  /* max-height: 50px; */
}

@media (min-width: 640px) {
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer-content {
    grid-template-columns: repeat(3, 1fr);
  }
}

.footer-section h4 {
  color: var(--light-blue);
  margin: 0 0 1rem 0;
  font-size: clamp(1rem, 2vw, 1.2rem);
}

.footer-section p {
  font-size: clamp(0.85rem, 1.5vw, 0.95rem);
  opacity: 0.9;
  margin: 0;
  line-height: 1.6;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section ul li {
  margin: 0.5rem 0;
  font-size: clamp(0.85rem, 1.5vw, 0.95rem);
}

.footer-section a {
  color: white;
  text-decoration: none;
  transition: 0.3s ease;
}

.footer-section a:active {
  opacity: 0.7;
}

@media (hover: hover) {
  .footer-section a:hover {
    color: var(--light-blue);
    text-decoration: underline;
  }
}

.social-icons {
  display: flex;
  gap: 1rem;
}

.social-icons a {
  width: clamp(36px, 8vw, 44px);
  height: clamp(36px, 8vw, 44px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  font-size: clamp(1rem, 2vw, 1.2rem);
  font-weight: bold;
  transition: 0.3s ease;
}

.social-icons a:active {
  transform: scale(0.9);
}

@media (hover: hover) {
  .social-icons a:hover {
    background: rgba(255,255,255,0.3);
    transform: translateY(-3px);
  }
}

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.2);
  padding: clamp(1rem, 3vw, 1.5rem);
  text-align: center;
  font-size: clamp(0.8rem, 1.5vw, 0.9rem);
  opacity: 0.8;
}

.footer-bottom p {
  margin: 0;
}

/* Responsive adjustments */
@media (max-width: 480px) {
  .navbar-content {
    padding: 1rem 1rem;
  }

  .footer-content {
    padding: 1.5rem;
  }
}
</style>