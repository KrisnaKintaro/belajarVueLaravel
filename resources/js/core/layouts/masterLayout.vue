<template>
    <div class="main-wrapper">
        <Navbar/>
        <div class="content-body">
            <router-view></router-view>
        </div>
        <Footer/>
    </div>
</template>

<script setup>
    import Navbar from '@/core/components/navbar.vue';
    import Footer from '@/core/components/footer.vue'
</script>

