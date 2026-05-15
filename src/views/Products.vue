<template>
  <div class="products-page">
    <header class="section-header">
      <h2>Our Fresh Dairy Range</h2>
      <p>Purely organic, 100% natural.</p>
    </header>

    <div class="product-grid">
      <div v-for="product in products" :key="product.id" class="product-card" @click="selectedProduct = product">
        <div class="img-container">
          <img :src="product.image" :alt="product.name">
        </div>
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p>{{ product.shortDesc }}</p>
          <span class="price">{{ product.price }}</span>
        </div>
      </div>
    </div>

    <!-- Product Detail Modal -->
    <div v-if="selectedProduct" class="modal-overlay" @click.self="selectedProduct = null">
      <div class="modal-content">
        <button class="close-btn" @click="selectedProduct = null">&times;</button>
        <div class="modal-body">
          <img :src="selectedProduct.image" />
          <div class="details">
            <h2>{{ selectedProduct.name }}</h2>
            <p class="description">{{ selectedProduct.longDesc }}</p>
            <p><strong>Benefits:</strong> {{ selectedProduct.benefits }}</p>
            <span class="modal-price">{{ selectedProduct.price }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const selectedProduct = ref(null);

const products = [
  {
    id: 1,
    name: 'Full Cream Milk',
    image: 'https://i0.wp.com/merudairy.co.ke/wp-content/uploads/2022/09/Mount-Kenya-Yoghurt-Strawberry-500ml-2.png?strip=info&w=280&ssl=1',
    shortDesc: 'Rich and creamy farm fresh milk.',
    longDesc: 'Our Full Cream Milk is sourced from grass-fed cows, ensuring the highest nutrient content and a taste that is unparalleled.',
    benefits: 'High in Calcium, Vitamin D, and Protein.',
    price: '$4.50'
  },
  {
    id: 1,
    name: 'Full Cream Milk',
    image: 'C:\\Users\\Flux\\Music\\new\\New folder\\Mount-Kenya-Milk-Dairy-Premium-6500ml.webp',
    shortDesc: 'Rich and creamy farm fresh milk.',
    longDesc: 'Our Full Cream Milk is sourced from grass-fed cows, ensuring the highest nutrient content and a taste that is unparalleled.',
    benefits: 'High in Calcium, Vitamin D, and Protein.',
    price: '$4.50'
  },
  {
    id: 1,
    name: 'Full Cream Milk',
    image: 'https://media-mba2-1.cdn.whatsapp.net/v/t61.24694-24/678652377_1859452288346011_3345000786990175991_n.jpg?ccb=11-4&oh=01_Q5Aa4gGaiGV-Tlomwgbq8h0ZXPmvvy6sV0F5nuNr3HpJ6734kQ&oe=6A12D3F2&_nc_sid=5e03e0&_nc_cat=104',
    shortDesc: 'Rich and creamy farm fresh milk.',
    longDesc: 'Our Full Cream Milk is sourced from grass-fed cows, ensuring the highest nutrient content and a taste that is unparalleled.',
    benefits: 'High in Calcium, Vitamin D, and Protein.',
    price: '$4.50'
  },
  {
    id: 1,
    name: 'Full Cream Milk',
    image: 'https://i0.wp.com/merudairy.co.ke/wp-content/uploads/2022/09/Mount-Kenya-Yoghurt-Strawberry-500ml-2.png?strip=info&w=280&ssl=1',
    shortDesc: 'Rich and creamy farm fresh milk.',
    longDesc: 'Our Full Cream Milk is sourced from grass-fed cows, ensuring the highest nutrient content and a taste that is unparalleled.',
    benefits: 'High in Calcium, Vitamin D, and Protein.',
    price: '$4.50'
  },
  {
    id: 2,
    name: 'Skimmed Milk',
    image: 'https://i0.wp.com/merudairy.co.ke/wp-content/uploads/2022/09/Mount-Kenya-Yoghurt-Strawberry-500ml-2.png?strip=info&w=280&ssl=1',
    shortDesc: 'Light and healthy for the fitness-focused.',
    longDesc: 'Perfect for your morning cereal or coffee without the extra fat. Still packed with all the essential vitamins.',
    benefits: 'High in Calcium, Vitamin D, and Protein.',
    price: '$4.50'
  },
  {
    id: 2,
    name: 'Skimmed Milk',
    image: 'https://images.unsplash.com/photo-1563636619-e9107da5a766?auto=format&fit=crop&w=400&q=80',
    shortDesc: 'Light and healthy for the fitness-focused.',
    longDesc: 'Perfect for your morning cereal or coffee without the extra fat. Still packed with all the essential vitamins.',
    benefits: 'Low fat, High protein, Heart healthy.',
    price: '$4.00'
  }
];
</script>

<style scoped>
/* Mobile-first responsive design */

.products-page { 
  padding: clamp(1rem, 4vw, 2rem);
  min-height: calc(100vh - 100px);
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  background: var(--color-background);
}

.section-header { 
  text-align: center; 
  margin-bottom: clamp(1.5rem, 5vw, 3rem); 
}

.section-header h2 { 
  font-size: clamp(1.6rem, 5vw, 2.5rem); 
  color: var(--primary-blue);
  margin: 0 0 0.5rem 0;
}

.section-header p {
  font-size: clamp(0.95rem, 2vw, 1.05rem);
  color: #666;
  margin: 0;
}

/* Product Grid - Mobile first (1 column) */
.product-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1rem, 3vw, 2rem);
  width: 100%;
}

/* Product Grid - 2 columns at 480px */
@media (min-width: 480px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Product Grid - 3 columns at 768px */
@media (min-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Product Grid - 4 columns at 1024px */
@media (min-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.product-card:active {
  transform: scale(0.98);
}

@media (hover: hover) {
  .product-card:hover { 
    transform: translateY(-8px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.15);
  }
}

.img-container { 
  width: 100%;
  height: clamp(150px, 40vw, 200px);
  overflow: hidden; 
  background: #f0f0f0;
}
.img-container img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover;
  transition: transform 0.3s ease;
}

@media (hover: hover) {
  .product-card:hover .img-container img {
    transform: scale(1.08);
  }
}

.product-info { 
  padding: clamp(1rem, 2vw, 1.5rem);
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.product-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: clamp(0.95rem, 2vw, 1.1rem);
  color: var(--color-heading);
}

.product-info p {
  margin: 0.3rem 0;
  font-size: clamp(0.8rem, 1.5vw, 0.9rem);
  color: #666;
  line-height: 1.4;
  flex-grow: 1;
}

.price { 
  color: var(--primary-blue); 
  font-weight: 800; 
  font-size: clamp(1rem, 2vw, 1.3rem);
  display: inline-block;
  margin-top: 0.8rem;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  padding: clamp(1rem, 4vw, 2rem);
  overflow-y: auto;
}

.modal-content {
  background: white;
  padding: clamp(1.2rem, 4vw, 2.5rem);
  border-radius: 16px;
  width: 100%;
  max-width: 600px;
  position: relative;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}

.modal-body { 
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1rem, 3vw, 2rem);
}

.modal-body img { 
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
  aspect-ratio: 4/3;
}

.details {
  display: flex;
  flex-direction: column;
}

.details h2 {
  font-size: clamp(1.3rem, 4vw, 1.8rem);
  color: var(--primary-blue);
  margin: 0 0 1rem 0;
}

.description {
  font-size: clamp(0.85rem, 2vw, 0.95rem);
  line-height: 1.6;
  color: #555;
  margin: 0 0 1rem 0;
}

.details p {
  font-size: clamp(0.85rem, 2vw, 0.95rem);
  margin: 0.5rem 0;
  color: #555;
}

.modal-price {
  color: var(--primary-blue);
  font-weight: 800;
  font-size: clamp(1.2rem, 3vw, 1.6rem);
  margin-top: 1rem;
}

.close-btn { 
  position: absolute; 
  top: 12px; 
  right: 12px; 
  font-size: clamp(1.5rem, 5vw, 2rem); 
  border: none; 
  background: white;
  cursor: pointer;
  color: #999;
  transition: color 0.3s;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.close-btn:hover {
  color: var(--primary-blue);
  background: #f5f5f5;
}

.close-btn:active {
  transform: scale(0.9);
}

/* Modal responsiveness for tablets and up */
@media (min-width: 640px) {
  .modal-body {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  
  .modal-body img {
    max-width: 100%;
  }
}

/* Additional mobile optimization */
@media (max-width: 640px) {
  .products-page {
    padding: 1rem 3%;
  }
  
  .section-header {
    margin-bottom: 1.5rem;
  }
}

@media (max-width: 480px) {
  .product-grid {
    gap: 0.8rem;
  }
  
  .products-page {
    padding: 0.8rem 2%;
  }
}
</style>