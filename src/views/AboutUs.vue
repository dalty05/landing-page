<template>
  <div class="page-container">
    <div class="content-wrapper">
      <h1>About Our Dairy</h1>
      <p class="subtitle">Delivering Excellence from Mt. Kenya</p>
      
      <div class="about-content">
        <p>We provide the freshest, highest quality milk in the region, sourced from grass-fed cows on the slopes of Mt. Kenya. With over 20 years of experience in sustainable dairy farming, we're committed to supporting local farmers and delivering exceptional products to our customers.</p>
        
        <div class="features-list">
          <div class="feature-item">
            <span class="feature-icon">🏔️</span>
            <h3>Mountain Heritage</h3>
            <p>Proud to harvest from Kenya's premier dairy region</p>
          </div>
          <div class="feature-item">
            <span class="feature-icon">♻️</span>
            <h3>Sustainable Practices</h3>
            <p>Committed to environmental responsibility and ethical farming</p>
          </div>
          <div class="feature-item">
            <span class="feature-icon">👥</span>
            <h3>Community Focus</h3>
            <p>Supporting 500+ local farmers and their families</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Mobile-first responsive design */

.page-container { 
  padding: clamp(1.5rem, 5vw, 3rem) clamp(1rem, 4vw, 2rem);
  min-height: calc(100vh - 100px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  background: linear-gradient(135deg, var(--bg-light) 0%, var(--color-background) 100%);
}

.content-wrapper {
  width: 100%;
  max-width: 800px;
  text-align: center;
}

h1 { 
  color: var(--primary-blue); 
  margin: 0 0 1rem 0;
}

.subtitle {
  font-size: clamp(1rem, 2vw, 1.3rem);
  color: #666;
  margin: 0 0 clamp(2rem, 5vw, 3rem) 0;
  font-weight: 500;
}

.about-content {
  text-align: left;
}

.about-content p {
  font-size: clamp(0.95rem, 2vw, 1.05rem);
  line-height: 1.8;
  margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
  color: #555;
}

/* Features Grid - Mobile first */
.features-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1.5rem, 3vw, 2rem);
  margin-top: clamp(2rem, 5vw, 3rem);
}

/* Features Grid - 2 columns at 640px */
@media (min-width: 640px) {
  .features-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Features Grid - 3 columns at 1024px */
@media (min-width: 1024px) {
  .features-list {
    grid-template-columns: repeat(3, 1fr);
  }
}

.feature-item {
  background: white;
  padding: clamp(1.2rem, 3vw, 2rem);
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  transition: 0.3s ease;
}

.feature-item:active {
  transform: scale(0.98);
}

@media (hover: hover) {
  .feature-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  }
}

.feature-icon {
  font-size: clamp(2.5rem, 6vw, 3.5rem);
  display: block;
  margin-bottom: 1rem;
}

.feature-item h3 {
  color: var(--primary-blue);
  margin: 0 0 0.5rem 0;
}

.feature-item p {
  color: #666;
  font-size: clamp(0.85rem, 1.5vw, 0.95rem);
  margin: 0;
  line-height: 1.4;
}

@media (max-width: 480px) {
  .page-container {
    padding: 1rem 3%;
  }
}
</style>