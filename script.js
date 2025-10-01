let vegetables = JSON.parse(localStorage.getItem('vegetables')) || [
  {name: 'Tomato', stock: 10},
  {name: 'Potato', stock: 15}
];
let basket = [];

function saveStock() {
  localStorage.setItem('vegetables', JSON.stringify(vegetables));
}

function login() {
  let user = document.getElementById('username').value;
  let pass = document.getElementById('password').value;

  if (user === 'user' && pass === '123') {
    window.location.href = 'user.html';
  } 
  else if (user === 'distributor' && pass === 'admin') {
    window.location.href = 'distributor.html';
  } 
  else {
    alert('Invalid credentials!');
  }
}

// Assign random prices to vegetables on login
function assignPrices() {
  vegetables = vegetables.map(veg => {
    if (!veg.price) {
      veg.price = Math.floor(Math.random() * 20) + 1;
    }
    return veg;
  });
  saveStock();
}

function displayVegetables() {
  let container = document.getElementById('veg-list');
  if (!container) return;
  container.innerHTML = '';
  vegetables.forEach((veg, index) => {
    container.innerHTML += `
      <p><strong>${veg.name}</strong> - Stock: ${veg.stock} - Price: $${veg.price}
      <button onclick="addToBasket(${index})">Add to Basket</button></p>
    `;
  });
}

// Add to basket and update total
function addToBasket(index) {
  if (vegetables[index].stock > 0) {
    vegetables[index].stock--;
    basket.push({name: vegetables[index].name, price: vegetables[index].price});
    saveStock();
    displayVegetables();
    updateBasket();
  } else {
    alert('Out of stock!');
  }
}

// Update basket and show total cost
function updateBasket() {
  let basketList = document.getElementById('basket');
  let total = 0;
  basketList.innerHTML = '';
  basket.forEach(item => {
    basketList.innerHTML += `<li>${item.name} - $${item.price}</li>`;
    total += item.price;
  });
  if (basket.length > 0) {
    basketList.innerHTML += `<li><strong>Total: $${total}</strong></li>`;
    basketList.innerHTML += `<button onclick="showCheckout(${total})">Checkout</button>`;
  }
}

// Show payment form
function showCheckout(total) {
  let container = document.querySelector('.container');
  container.innerHTML = `
    <h2>Payment Gateway</h2>
    <p>Total Amount: <strong>$${total}</strong></p>
    <label><input type="radio" name="paymethod" value="credit" checked> Credit Card</label>
    <label><input type="radio" name="paymethod" value="debit"> Debit Card</label>
    <div id="card-form">
      <input type="text" id="cardName" placeholder="Name on Card"><br><br>
      <input type="text" id="cardNumber" placeholder="Card Number"><br><br>
      <input type="text" id="expMonth" placeholder="Expiry Month (MM)">
      <input type="text" id="expYear" placeholder="Expiry Year (YY)"><br><br>
      <input type="password" id="cvv" placeholder="CVV"><br><br>
      <button onclick="confirmPayment(${total})">Confirm Payment</button>
    </div>
  `;
}

// Simulate payment transfer
function confirmPayment(total) {
  // Simulate payment processing
  setTimeout(() => {
    document.querySelector('.container').innerHTML = `
      <h2>Payment Successful!</h2>
      <p>$${total} transferred to Account No: <strong>518011154097</strong></p>
      <p>Thank you for shopping with us!</p>
    `;
  }, 1200);
}

// On user.html, assign prices and display vegetables
if (window.location.pathname.endsWith('user.html')) {
  assignPrices();
  displayVegetables();
}

function displayStock() {
  let container = document.getElementById('stock-list');
  if (!container) return;
  container.innerHTML = '';
  vegetables.forEach((veg, index) => {
    container.innerHTML += `
      <p><strong>${veg.name}</strong> - Stock: ${veg.stock} 
      <button onclick="increaseStock(${index})">+1</button></p>
    `;
  });
}

function increaseStock(index) {
  vegetables[index].stock++;
  saveStock();
  displayStock();
}

function addVegetable() {
  let name = document.getElementById('newName').value;
  let stock = parseInt(document.getElementById('newStock').value);
  if (name && stock > 0) {
    vegetables.push({name: name, stock: stock});
    saveStock();
    displayStock();
  } else {
    alert('Please enter valid details');
  }
}