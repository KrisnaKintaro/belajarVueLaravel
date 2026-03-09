import { createRouter, createWebHistory } from 'vue-router';

import authLayout from '@/core/layouts/authLayout.vue';
import masterLayout from '@/core/layouts/masterLayout.vue';

import login from '@/modules/auth/pages/login.vue'
import dashboard from '@/modules/dashboard/pages/dashboard.vue';
import dashboard2 from '@/modules/dashboard/pages/dashboard2.vue';
import gedungList from '@/modules/gedung/pages/gedungList.vue';


const routes =[
    {
        path : '/',
        component : authLayout,
        children : [
            {
                path : '/',
                name : 'login',
                component : login
            }
        ]
    },
    {
        path : '/dashboard',
        component : masterLayout,
        children : [
            {
                path : '/dashboard',
                name : 'dashboard',
                component : dashboard
            },
            {
                path : '/dashboard2',
                name : 'dashboard2',
                component : dashboard2
            },
            {
                path : '/gedungList',
                name : 'gedungList',
                component : gedungList
            }
        ]
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
