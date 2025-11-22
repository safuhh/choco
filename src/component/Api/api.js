const BASE_URL = "http://localhost:3000";

export async function getUserByEmail(email) {
  const res = await fetch(`${BASE_URL}/users?email=${email}`);
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

export async function registerUser(user) {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error("Failed to register user");
  return res.json();
}



export async function addToCart(item) {
  try {
    // Check if same product already exists for this user
    const res = await fetch(
      `${BASE_URL}/cart?userId=${item.userId}&productId=${item.productId}`
    );
    const existing = await res.json();

    if (existing.length > 0) {
      const current = existing[0];
      const updatedQty = current.quantity + 1;

      const updateRes = await fetch(`${BASE_URL}/cart/${current.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: updatedQty }),
      });
      if (!updateRes.ok) throw new Error("Failed to update cart");
      return updateRes.json();
    } else {
      // Add new item to cart
      const addRes = await fetch(`${BASE_URL}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      if (!addRes.ok) throw new Error("Failed to add new item to cart");
      return addRes.json();
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
}



// Fetch all rpoduct
const BASE = "http://localhost:3000/products";

export async function getProducts() {
  try {
    const res = await fetch(BASE);
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("Fetch failed:", error);
    return [];
  }
}

export async function getProduct(id) {
  try {
    const res = await fetch(`${BASE}/${id}`);
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Fetch failed:", error);
    return null;
  }
}

// wishlist

export async function addToWishlist(item) {
  const res = await fetch("http://localhost:3000/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error("Failed to add to wishlist");
  return res.json();
}
export async function getWishlist(userId) {
  const res = await fetch(`http://localhost:3000/wishlist?userId=${userId}`);
  if (!res.ok) throw new Error("Failed to fetch wishlist");
  return res.json();
}

export async function removeFromWishlist(id) {
  const res = await fetch(`http://localhost:3000/wishlist/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to remove from wishlist");
  return res.json();
}
