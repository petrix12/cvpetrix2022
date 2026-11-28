/* import { createRouter, createWebHistory } from 'vue-router' */
import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
	{
		path: '/',
		name: 'Home',
		component: Home
	},
	{
		path: '/admin',
		name: 'Admin',
		component: () => import('../views/Admin.vue')
	},
	// Anclas del tema (#intro, #portfolio…) en hash history se leen como rutas (/intro…).
	// Si no hay match, la vista queda en blanco; redirigimos al Home.
	{
		path: '/:pathMatch(.*)*',
		redirect: '/'
	}
]

/* const router = createRouter({
	history: createWebHistory(process.env.BASE_URL),
	routes
}) */

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router