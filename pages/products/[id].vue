<template>
  <div>
    <Head>
      <Title>Nuxt Dojo | {{ data.title }}</Title>
      <Meta name="description" :content="data.description" />
    </Head>

    <ProductDetails :product="data" />
  </div>
</template>

<script setup>
const { id } = useRoute().params;
const uri = `https://fakestoreapi.com/products/${id}`;

// fetch
const { data } = await useFetch(uri, { key: id });

if (!data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Product not found",
    fatal: true,
  });
}

definePageMeta({
  layout: "products",
});
</script>

<style scoped></style>
