<template>
    <div class="p-6">
        <h2 class="text-xl font-bold mb-4">Daftar Gedung</h2>
        <div v-if="loading">Mengambil data...</div>
        <table v-else border="1" width="100%" style="border-collapse: collapse;">
            <thead>
                <tr style="background-color: #eee;">
                    <th>Nama Gedung</th>
                    <th>Lokasi</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="g in gedungs" :key="g.id">
                    <td>{{ g.nama_gedung }}</td>
                    <td>{{ g.lokasi }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<script setup>
    import { ref, onMounted } from 'vue';
    import api from '@/core/plugins/api'; // Si kurir
    import apiUrl from '@/core/constants/apiUrl'; // Peta alamat

    const gedungs = ref([]);
    const loading = ref(true);

    const getData = async () => {
    try {
        // Alurnya: api (axios) memanggil alamat dari apiUrl
        const response = await api.get(apiUrl.GET_GEDUNG);
        gedungs.value = response.data;
    } catch (error) {
        console.error("Error nih:", error);
    } finally {
        loading.value = false;
    }
    };

    onMounted(() => {
    getData();
    });
</script>
