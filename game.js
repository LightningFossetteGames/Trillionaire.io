const STARTING_MONEY = 1_000_000_000_000;
let netWorth = STARTING_MONEY;

// Ask story question
setTimeout(() => {
  const answer = confirm("Do you want to know how you got the money?");
  if (answer) {
    alert("You went mining and found MILLIONS of gold! 💰⛏️");
  }
}, 500);

const placeholderImage = "https://cdn-icons-png.flaticon.com/512/3081/3081559.png";

// 75 Realistic Items
const items = [
  { name: 'Coffee', price: 3 }, { name: 'Snack Bar', price: 5 },
  { name: 'Soda', price: 2 }, { name: 'Air Jordans', price: 125 },
  { name: 'AirPods', price: 199 }, { name: 'Gaming Console', price: 299 },
  { name: 'Drone', price: 350 }, { name: 'Smartphone', price: 699 },
  { name: 'Bike', price: 800 }, { name: 'Kitten', price: 1500 },
  { name: 'Puppy', price: 1500 }, { name: 'Horse', price: 2500 },
  { name: 'Gold Earrings', price: 2000 }, { name: 'Electric Scooter', price: 400 },
  { name: 'Hot Tub', price: 6000 }, { name: 'Diamond Ring', price: 10000 },
  { name: 'Jet Ski', price: 12000 }, { name: 'Rolex', price: 15000 },
  { name: 'Ford F-150', price: 30000 }, { name: 'Tesla', price: 75000 },
  { name: 'Ferrari', price: 250000 }, { name: 'Golf Course', price: 800000 },
  { name: 'Single Family Home', price: 300000 }, { name: 'Gold Bar', price: 700000 },
  { name: 'Private Island (Tiny)', price: 2000000 }, { name: 'McDonalds Franchise', price: 1500000 },
  { name: 'Superbowl Ad', price: 5250000 }, { name: 'Yacht', price: 7500000 },
  { name: 'Race Horse', price: 9000000 }, { name: 'Formula 1 Car', price: 15000000 },
  { name: 'Movie Production', price: 100000000 }, { name: 'Boeing 747', price: 148000000 },
  { name: 'Cruise Ship', price: 930000000 }, { name: 'Skyscraper', price: 850000000 },
  { name: 'NBA Team', price: 2120000000 }, { name: 'Football Team', price: 4100000000 },
  { name: 'Space Mansion', price: 30000000000 }, { name: 'Ocean City', price: 90000000000 },
  { name: 'Mars House', price: 200000000000 }, { name: 'Moon Base', price: 150000000000 },
  { name: 'Space Station', price: 75000000000 }, { name: 'Nuclear Submarine', price: 25000000000 },
  { name: 'Helicopter', price: 31000000 }, { name: 'Theme Park', price: 3500000000 },
  { name: 'VR Metaverse Company', price: 15000000000 }, { name: 'AI Super Lab', price: 45000000000 },
  { name: 'Galactic Fleet', price: 500000000000 }, { name: 'Private Country', price: 800000000000 },
  // extra filler up to 75 items:
  ...Array.from({ length: 25 }, (_, i) => ({
    name: `Luxury Item #${i + 1}`,
    price: (i + 1) * 1000000
  }))
].map(i => ({ ...i, image: placeholderImage, count: 0 }));

items.forEach(item => item.initialPrice = item.price);

const shopDiv = document.getElementById('shop');
const networthDiv = document.getElementById('networth');
const summaryDiv = document.getElementById('summary');
const receiptBtn = document.getElementById('receipt');

// Build shop
items.forEach((item, index) => {
  const div = document.createElement('div');
  div.className = 'item';
  div.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>Price: $<span id="price-${index}">${item.price.toLocaleString()}</span></p>
    <p>Bought: <span id="count-${index}">0</span></p>
    <button onclick="buy(${index})">Buy</button>
  `;
  shopDiv.appendChild(div);
});

function updateNetWorth() {
  networthDiv.textContent = `Net Worth: $${netWorth.toLocaleString()}`;
}

window.buy = index => {
  const item = items[index];
  if (netWorth >= item.price) {
    netWorth -= item.price;
    item.count++;
    item.price = Math.ceil(item.price * 1.15);
    document.getElementById(`count-${index}`).textContent = item.count;
    document.getElementById(`price-${index}`).textContent = item.price.toLocaleString();
    updateNetWorth();
  }
};

receiptBtn.addEventListener('click', () => {
  let text = 'Receipt:\n';
  items.forEach(i => i.count > 0 && (text += `${i.name} x${i.count}\n`));
  summaryDiv.textContent = text === 'Receipt:\n' ? "You didn't buy anything!" : text;

  netWorth = STARTING_MONEY;
  items.forEach((i, n) => {
    i.count = 0;
    i.price = i.initialPrice;
    document.getElementById(`count-${n}`).textContent = 0;
    document.getElementById(`price-${n}`).textContent = i.price.toLocaleString();
  });

  updateNetWorth();
});

updateNetWorth();
