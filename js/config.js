// Everything the shop owner needs to change is in this file.
const SHOP = {
  name: 'Crate & Carrot',
  address: '100 Sample Street, Your City',
  phone: '+1 555 555 0100',
  email: 'hello@example.com',
  // Put the real address or "latitude,longitude" here to show a live Google Map.
  // While it is empty, the page shows a drawn sample map.
  mapQuery: '',
  currency: 'CAD',
  offersEnd: 0, // offers run to the end of this weekday; 0 is Sunday
  hours: { // index 0 is Sunday; null means closed
    0: ['10:00', '17:00'], 1: ['08:00', '20:00'], 2: ['08:00', '20:00'], 3: ['08:00', '20:00'],
    4: ['08:00', '20:00'], 5: ['08:00', '21:00'], 6: ['09:00', '21:00'],
  },
};
const DEPARTMENTS = [
  { id: 'food', name: 'Food', text: 'Fruit, vegetables, bread, dairy and eggs' },
  { id: 'personal-care', name: 'Personal Care', text: 'Soap, shampoo and everyday bathroom needs' },
  { id: 'household-care', name: 'Household Care', text: 'Laundry, cleaning and paper goods' },
];
// A product with `was` appears in the offers. `art` is one of the drawings in index.html.
const PRODUCTS = [
  { dept: 'food', name: 'Vine tomatoes', unit: '500 g', price: 2.99, was: 3.99, art: 'tomato' },
  { dept: 'food', name: 'Mild cheddar', unit: '400 g', price: 5.99, was: 8.49, art: 'cheese' },
  { dept: 'food', name: 'Avocados', unit: 'pack of 3', price: 3.99, was: 4.99, art: 'avocado' },
  { dept: 'personal-care', name: 'Family shampoo', unit: '750 ml', price: 5.49, was: 7.99, art: 'shampoo' },
  { dept: 'household-care', name: 'Laundry liquid', unit: '3 L', price: 10.99, was: 15.99, art: 'laundry' },
  { dept: 'household-care', name: 'Paper towels', unit: '6 rolls', price: 7.49, was: 9.99, art: 'towels' },
  { dept: 'food', name: 'Bananas', unit: 'bunch of 6', price: 1.89, art: 'banana' },
  { dept: 'food', name: 'Red apples', unit: '1 kg', price: 3.49, art: 'apple' },
  { dept: 'food', name: 'Farmhouse loaf', unit: '700 g', price: 4.25, art: 'bread' },
  { dept: 'food', name: 'Whole milk', unit: '2 L', price: 4.79, art: 'milk' },
  { dept: 'food', name: 'Free-range eggs', unit: '12', price: 5.49, art: 'eggs' },
  { dept: 'food', name: 'Broccoli', unit: 'each', price: 2.49, art: 'broccoli' },
  { dept: 'personal-care', name: 'Toothpaste', unit: '100 ml', price: 2.99, art: 'toothpaste' },
  { dept: 'personal-care', name: 'Hand wash', unit: '300 ml', price: 3.49, art: 'handwash' },
  { dept: 'personal-care', name: 'Bar soap', unit: 'pack of 4', price: 4.29, art: 'soap' },
  { dept: 'household-care', name: 'Kitchen spray', unit: '750 ml', price: 3.99, art: 'spray' },
  { dept: 'household-care', name: 'Sponges', unit: 'pack of 5', price: 2.79, art: 'sponge' },
  { dept: 'household-care', name: 'Dish soap', unit: '500 ml', price: 2.99, art: 'dish' },
];
