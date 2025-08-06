// JavaScript

const games = [
  {
    id: 1,
    title: "The Legend of Zelda: Breath of the Wild",
    price: 59.99,
    image:
      "https://juegosdigitalescolombia.com/files/images/productos/1637876641-the-legend-of-zelda-breath-of-the-wild.jpg",
  },
  {
    id: 2,
    title: "God of War",
    price: 49.99,
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg",
  },
  {
    id: 3,
    title: "Cyberpunk 2077",
    price: 39.99,
    image:
      "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg",
  },
  {
    id: 4,
    title: "Minecraft",
    price: 26.95,
    image: "https://upload.wikimedia.org/wikipedia/en/5/51/Minecraft_cover.png",
  },
  {
    id: 5,
    title: "Super Mario Odyssey",
    price: 59.99,
    image:
      "https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey.jpg",
  },
];

const gamesContainer = document.getElementById("games-container");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalDisplay = document.getElementById("cart-total");

let cart = [];

function renderGames() {
  games.forEach((game) => {
    const card = document.createElement("div");
    card.className = "game-card";

    card.innerHTML = `
        <img src="${game.image}" alt="${game.title}" />
        <h3>${game.title}</h3>
        <p>Precio: $${game.price.toFixed(2)}</p>
        <button onclick="addToCart(${game.id})">Añadir al carrito</button>
      `;

    gamesContainer.appendChild(card);
  });
}

function addToCart(gameId) {
  const game = games.find((g) => g.id === gameId);
  const itemInCart = cart.find((item) => item.id === gameId);

  if (itemInCart) {
    itemInCart.quantity++;
  } else {
    cart.push({ ...game, quantity: 1 });
  }
  renderCart();
}

function renderCart() {
  cartItemsContainer.innerHTML = "";
  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty">El carrito está vacío.</p>';
    cartTotalDisplay.textContent = "Total: $0";
    return;
  }

  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
        <span>${item.title} x${item.quantity}</span>
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
      `;
    cartItemsContainer.appendChild(itemDiv);
  });

  cartTotalDisplay.textContent = `Total: $${total.toFixed(2)}`;
}

renderGames();
renderCart();
