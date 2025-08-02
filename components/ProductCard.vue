<template>
  <div class="p-3 rounded-md bg-white shadow-md h-full text-center">
    <img :src="product.image" :alt="product.title" class="thumb" />
    <NuxtLink :to="`/products/${product.id}`">
      <p class="bg-[#12b488] text-white px-3 py-2 rounded-md text-sm my-4">
        View details
      </p>
    </NuxtLink>
  </div>
</template>

<script setup>
const { product } = defineProps(["product"]);
</script>

<style scoped>
.thumb {
  max-height: 120px;
  max-width: 70%;
  margin: 0 auto;
}
</style>
