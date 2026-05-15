import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Products from '../views/Products.vue';
import AboutUs from '../views/AboutUs.vue';
import ContactUs from '../views/ContactUs.vue';
import Blog from '../views/Blog.vue';
import FoodSafetyPolicy from '../views/FoodSafetyPolicy.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/products', name: 'Products', component: Products },
  { path: '/about', name: 'AboutUs', component: AboutUs },
  { path: '/contact', name: 'ContactUs', component: ContactUs },
  { path: '/blog', name: 'Blog', component: Blog },
  { path: '/food-safety', name: 'FoodSafetyPolicy', component: FoodSafetyPolicy },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;