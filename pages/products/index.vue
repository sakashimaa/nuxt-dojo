<template>
  <div>
    <div class="grid grid-cols-4 gap-5">
      <div v-for="p in data">
        <ProductCard :product="p" />
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: "products",
});

const { data } = await useFetch("https://fakestoreapi.com/products");

useHead({
  title: "Nuxt Dojo | Merch",
});
</script>

<style scoped></style>
