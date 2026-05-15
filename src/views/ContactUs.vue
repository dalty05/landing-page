<template>
  <div class="page-container">
    <div class="content-wrapper">
      <h1>Get In Touch</h1>
      <p class="subtitle">We'd love to hear from you</p>
      
      <div class="contact-content">
        <div class="contact-info">
          <div class="info-item">
            <span class="info-icon">✉️</span>
            <h3>Email</h3>
            <a href="mailto:maziwa@merudairy.co.ke">maziwa@merudairy.co.ke</a>
          </div>
          
          <div class="info-item">
            <span class="info-icon">📱</span>
            <h3>Phone</h3>
            <a href="tel:+254710901376">+254 710 901 376</a>
          </div>
          
          <div class="info-item">
            <span class="info-icon">📍</span>
            <h3>Location</h3>
            <p>Ruiru Town, Kiambu County, Kenya</p>
          </div>
        </div>

        <div class="social-section">
          <h3>Follow Us</h3>
          <div class="social-links">
            <a href="https://www.facebook.com/MountKenyaMilkOfficial" target="_blank" class="social-btn" title="Facebook">f</a>
            <a href="http://twitter.com/mountkenyamilk" target="_blank" class="social-btn" title="Twitter">𝕏</a>
            <a href="http://instagram.com/mountkenyamilk" target="_blank" class="social-btn" title="Instagram">📷</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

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
  max-width: 700px;
  text-align: center;
}

h1 { 
  color: var(--primary-blue); 
  margin: 0 0 1rem 0;
}

.subtitle {
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: #666;
  margin: 0 0 clamp(2rem, 5vw, 3rem) 0;
  font-weight: 500;
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 5vw, 3rem);
}

/* Contact Info Section */
.contact-info {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1.5rem, 3vw, 2rem);
}

@media (min-width: 640px) {
  .contact-info {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .contact-info {
    grid-template-columns: repeat(3, 1fr);
  }
}

.info-item {
  background: white;
  padding: clamp(1.5rem, 3vw, 2rem);
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  transition: 0.3s ease;
}

.info-item:active {
  transform: scale(0.98);
}

@media (hover: hover) {
  .info-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  }
}

.info-icon {
  font-size: clamp(2.5rem, 6vw, 3rem);
  display: block;
  margin-bottom: 1rem;
}

.info-item h3 {
  color: var(--primary-blue);
  margin: 0 0 0.8rem 0;
  font-size: clamp(1rem, 2vw, 1.2rem);
}

.info-item p,
.info-item a {
  font-size: clamp(0.9rem, 1.5vw, 1rem);
  color: #666;
  margin: 0;
  line-height: 1.6;
}

.info-item a {
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: 500;
}

.info-item a:active {
  opacity: 0.7;
}

@media (hover: hover) {
  .info-item a:hover {
    text-decoration: underline;
    color: var(--light-blue);
  }
}

/* Social Section */
.social-section {
  margin-top: clamp(1rem, 3vw, 2rem);
}

.social-section h3 {
  color: var(--primary-blue);
  margin-bottom: clamp(1rem, 2vw, 1.5rem);
  font-size: clamp(1rem, 2vw, 1.3rem);
}

.social-links {
  display: flex;
  justify-content: center;
  gap: clamp(1rem, 2vw, 1.5rem);
  flex-wrap: wrap;
}

.social-btn {
  width: clamp(44px, 10vw, 60px);
  height: clamp(44px, 10vw, 60px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-blue);
  color: white;
  text-decoration: none;
  border-radius: 50%;
  font-weight: bold;
  font-size: clamp(1.2rem, 3vw, 1.5rem);
  transition: 0.3s ease;
}

.social-btn:active {
  transform: scale(0.9);
}

@media (hover: hover) {
  .social-btn:hover {
    background: var(--light-blue);
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 119, 182, 0.3);
  }
}

@media (max-width: 480px) {
  .page-container {
    padding: 1rem 3%;
  }
  
  .info-item {
    padding: 1.2rem;
  }
}
</style>

