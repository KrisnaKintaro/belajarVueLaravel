import { createRouter, createWebHistory } from 'vue-router';

import login from '@/modules/auth/pages/login.vue'
import dashboard from '@/modules/dashboard/pages/dashboard.vue';

const routes =[
    {
        path : '/',
        name : 'login',
        component : login,
    },
    {
        path : '/dashboard',
        name : 'dashboard',
        component : dashboard
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});
export default router;
