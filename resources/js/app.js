import './bootstrap';
import {createApp} from 'vue';

import appMain from '@/core/app.vue'
import router from '@/core/router';

const app = createApp(appMain);

app.use(router);
app.mount('#app');

