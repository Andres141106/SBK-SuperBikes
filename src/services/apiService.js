const API_URL = "https://fakestoreapi.com/products";

export const getProducts = async () => (await fetch(API_URL)).json();

export const createProduct = async (data) =>
  (await fetch(API_URL, { method: "POST", body: JSON.stringify(data) })).json();

export const updateProduct = async (id, data) =>
  (
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  ).json();

export const deleteProduct = async (id) =>
  (await fetch(`${API_URL}/${id}`, { method: "DELETE" })).json();
