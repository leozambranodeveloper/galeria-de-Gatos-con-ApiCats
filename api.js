export async function getCats(limit = 12) {
  const url = `https://api.thecatapi.com/v1/images/search?limit=${limit}`;
  const res = await fetch(url);
  return await res.json();
}
