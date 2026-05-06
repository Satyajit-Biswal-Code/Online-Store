const products = [
  {
    id: 1,
    name: "Shoes",
    price: 1000,
    img: "https://tse1.mm.bing.net/th/id/OIP.HTPCXU0TOFrfyfqdBkHXsAHaFE?pid=Api",
  },
  {
    id: 2,
    name: "Watch",
    price: 1500,
    img: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?cs=srgb&dl=wood-wristwatch-time-190819.jpg&fm=jpg",
  },
  {
    id: 3,
    name: "Phone",
    price: 10000,
    img: "https://images.macrumors.com/t/l33xgalOrfexcvaGGli6E-htql8=/2500x0/filters:no_upscale()/article-new/2025/03/Foldable-iPhone-2023-Feature-Homescreen.jpg",
  },
  {
    id: 4,
    name: "Bag",
    price: 800,
    img: "https://static.vecteezy.com/system/resources/thumbnails/022/252/071/small_2x/beautiful-women-leather-handbag-generative-ai-photo.jpg",
  },
  {
    id: 1,
    name: "kidsWear",
    price: 300,
    img: "https://tse3.mm.bing.net/th/id/OIP.kskwB1H0piL_sjDk8zsDNwHaDt?pid=Api&P=0&h=180",
  },
  {
    id: 2,
    name: "Pants",
    price: 1566,
    img: "https://i5.walmartimages.com/seo/PatPat-Boys-Cargo-Pants-with-Pocket-Cotton-Solid-Sweatpants-Size-5-10_8df02be5-acd6-4fea-855b-12291d4f0429.4df5426ea0ba97a5b282fbfb1d1803a2.jpeg",
  },
  {
    id: 3,
    name: "Laptop",
    price: 50000,
    img: "https://tse1.mm.bing.net/th/id/OIP.sj-Q9k8ugF2ln1Hzdpq6AgHaE7?pid=Api&P=0&h=180",
  },
  {
    id: 4,
    name: "Deo",
    price: 280,
    img: "https://tse1.mm.bing.net/th/id/OIP.XyoMIBWzPYDxEAnMKk6qdwHaEK?pid=Api&P=0&h=180",
  },
];

let cart = [];
let wishlist = [];

function displayProducts(data) {
  let container = document.getElementById("products");
  container.innerHTML = "";

  data.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
        <button onclick="addToWishlist(${p.id})">❤️</button>
      </div>
    `;
  });
}

displayProducts(products);

// Search
document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase();
  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
});

// Cart
function addToCart(id) {
  let item = products.find(p => p.id === id);
  cart.push(item);
  document.getElementById("cartCount").innerText = cart.length;
  showCart();
}

function showCart() {
  let modal = document.getElementById("cartModal");
  modal.style.display = "block";

  let cartItems = document.getElementById("cartItems");
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach(item => {
    total += item.price;
    cartItems.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

// Wishlist
function addToWishlist(id) {
  let item = products.find(p => p.id === id);
  wishlist.push(item);
  document.getElementById("wishCount").innerText = wishlist.length;
}

// Buy
function buy() {
  alert("Order Placed Successfully!");
  cart = [];
  document.getElementById("cartCount").innerText = 0;
  closeCart();
}