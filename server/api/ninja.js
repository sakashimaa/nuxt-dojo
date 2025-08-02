export default defineEventHandler(async (event) => {
  const { data } = await $fetch(
    "https://api.currencyapi.com/v3/latest?apikey=cur_live_gAMrl2TVbbLa3mY0B2eUUDiZSfG1xa0z7ydxhafP"
  );

  return data;
});
