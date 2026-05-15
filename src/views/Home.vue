<template>
  <div class="home-container">
   
    



    <section class="hero-section">
      <div class="carousel">
        <transition :name="transitionName" mode="out-in">
          <div class="slide" :key="slides[currentIndex]">
            <img :src="slides[currentIndex]" alt="Mt Kenya Dairy" />
          </div>
        </transition>
      </div>
      <div class="hero-overlay">
        <div class="badge">100% Organic & Fresh</div>
        <h1>Pure Goodness from <br> <span>The Slopes of Mt. Kenya</span></h1>
        <p>Nutritious, creamy, and farm-fresh milk delivered to your local store every morning.</p>
        <div class="hero-btns">
          <router-link to="/products" class="cta-btn primary">Our Products</router-link>
          <router-link to="/about" class="cta-btn secondary">Our Story</router-link>
        </div>
      </div>
    </section>

  
    


    <section class="stats-bar">
      <div class="stat-item">
        <span class="stat-num">50k+</span>
        <span class="stat-label">Happy Customers</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">100%</span>
        <span class="stat-label">Natural Milk</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">24hrs</span>
        <span class="stat-label">Farm to Fridge</span>
      </div>
    </section>


    


    <section class="features-section">
      <div class="section-title">
        <h2>Why Mt. Kenya Milk?</h2>
        <div class="underline"></div>
      </div>
      <div class="feature-grid">
        <div class="feature-card">
          <div class="icon">🌿</div>
          <h3>Grass Fed Cows</h3>
          <p>Our cows graze on the lush, high-altitude pastures of the Meru region.</p>
        </div>
        <div class="feature-card">
          <div class="icon">🧪</div>
          <h3>Zero Additives</h3>
          <p>No preservatives, no chemicals. Just pure milk the way nature intended.</p>
        </div>
        <div class="feature-card">
          <div class="icon">🚚</div>
          <h3>Daily Delivery</h3>
          <p>We ensure that our products reach the market within hours of production.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const slides = [
  'https://shop.mountkenyamilk.co.ke/assets/img/slider/auth-screens.png',
  'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/e6fddf187373237.6586f8ee1721f.png',
  'https://tse2.mm.bing.net/th/id/OIP.8en3o7tNDO-IwwEloTVcaQHaCm?rs=1&pid=ImgDetMain&o=7&rm=3'
];

const currentIndex = ref(0);
const transitionName = ref('swipe');

onMounted(() => {
  setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % slides.length;
  }, 5000);
});
</script>

<style scoped>






.hero-section {
  position: relative;
  width: 100%;
  height: clamp(280px, 80vh, 90vh);
  background: #000;
  overflow: hidden;
}

.carousel,
.slide,
.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  /* background: linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%); */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: clamp(1rem, 4vw, 3rem);
  color: white;
}

.badge {
  background: var(--light-blue);
  width: fit-content;
  padding: clamp(0.3rem, 1vw, 0.5rem) clamp(0.8rem, 2vw, 1rem);
  border-radius: 20px;
  font-size: clamp(0.65rem, 1.5vw, 0.8rem);
  font-weight: bold;
  margin-bottom: clamp(0.5rem, 2vw, 1rem);
}

.hero-overlay h1 {
  font-size: clamp(1.5rem, 5vw, 3.5rem);
  line-height: 1.1;
  margin: 0 0 clamp(0.5rem, 2vw, 1.5rem) 0;
  word-break: break-word;
  
}

.hero-overlay h1 span {
  color: var(--light-blue);
  display: block;
}

.hero-overlay p {
  font-size: clamp(0.85rem, 2.5vw, 1.2rem);
  opacity: 0.9;
  margin-bottom: clamp(1rem, 3vw, 2rem);
  line-height: 1.5;
  max-width: 100%;
}

.hero-btns {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(0.5rem, 2vw, 1rem);
}

.cta-btn {
  padding: clamp(0.6rem, 1.5vw, 0.8rem) clamp(1rem, 3vw, 2rem);
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
  transition: 0.3s ease;
  font-size: clamp(0.8rem, 2vw, 1rem);
  border: 2px solid transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
}

.cta-btn.primary {
  background: var(--primary-blue);
  color: white;
}

.cta-btn.secondary {
  border: 2px solid white;
  background: transparent;
  color: white;
}

.cta-btn:active {
  transform: scale(0.95);
}

@media (hover: hover) {
  .cta-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  }
}







.stats-bar {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1.5rem, 3vw, 2rem);
  background: white;
  padding: clamp(1.5rem, 5vw, 3rem);
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  width: 100%;
}

.stat-item {
  text-align: center;
  padding: clamp(0.5rem, 2vw, 1rem);
}

.stat-num {
  display: block;
  font-size: clamp(1.6rem, 4vw, 2.5rem);
  font-weight: 800;
  color: var(--primary-blue);
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #666;
  font-weight: 500;
  font-size: clamp(0.8rem, 1.5vw, 0.95rem);
}







@media (min-width: 640px) {
  .stats-bar {
    grid-template-columns: repeat(2, 1fr);
  }
}






@media (min-width: 1024px) {
  .stats-bar {
    grid-template-columns: repeat(3, 1fr);
  }
}






.features-section {
  padding: clamp(1.5rem, 5vw, 3rem);
  background: var(--bg-light);
  width: 100%;
  text-align: center;
}

.section-title {
  margin-bottom: clamp(1.5rem, 5vw, 3rem);
}

.section-title h2 {
  color: var(--primary-blue);
  margin-bottom: 0.5rem;
}

.underline {
  width: 60px;
  height: 4px;
  background: var(--light-blue);
  margin: 1rem auto 0;
  border-radius: 2px;
}

/* Feature Grid - Mobile first (1 column) */
.feature-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1.5rem, 3vw, 2rem);
  width: 100%;
}

.feature-card {
  background: white;
  padding: clamp(1.2rem, 3vw, 2.5rem);
  border-radius: 15px;
  transition: 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.feature-card:active {
  transform: scale(0.98);
}

@media (hover: hover) {
  .feature-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.1);
  }
}

.feature-card .icon {
  font-size: clamp(2rem, 5vw, 3.5rem);
  margin-bottom: 1rem;
  display: block;
}

.feature-card h3 {
  color: var(--primary-blue);
  margin: 0 0 0.5rem 0;
}

.feature-card p {
  color: #555;
  font-size: clamp(0.85rem, 2vw, 0.95rem);
  line-height: 1.6;
  margin: 0;
}

/* Feature Grid - 2 columns at 640px */
@media (min-width: 640px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Feature Grid - 3 columns at 1024px */
@media (min-width: 1024px) {
  .feature-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Transitions */
.swipe-enter-active,
.swipe-leave-active {
  transition: all 0.6s ease;
}

.swipe-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.swipe-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}
</style>