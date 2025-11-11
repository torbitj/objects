const desserts = [
  {
  name: `ice cream`,
  price: `$3`
  }, {
  name: `cherry pie`,
  price: `$6`
  }, {
  name: `blueberry cheesecake`,
  price: `$12`
  }
]

const displayDessertName = (dessertArray) => {
  for (let i = 0; i < dessertArray.length; i++) {
    const dessertName = dessertArray[i].name;
    console.log(dessertName);
  }
}

displayDessertName(desserts);