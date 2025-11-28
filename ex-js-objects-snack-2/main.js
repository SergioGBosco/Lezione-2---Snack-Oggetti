// ESERCIZIO 1

// const hamburger = { name: "Cheese Burger", weight: 250 };
// const secondBurger = hamburger;
// secondBurger.name = `Double Cheese Burger`;
// secondBurger.weight = 500;


// console.log(hamburger.name); // ?
// console.log(secondBurger.name ); // ?

// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//RISPOSTA

//haburger.name "Double Cheese Burger"
//secondBurger.name "Double Cheese Burger"

// In totale il numero di oggetti creati è 1

//ESERCIZIO 2

// const hamburger = {
//   name: "Cheese Burger",
//   weight: 250,
//   ingredients: ["Cheese", "Meet", "Bread", "Tomato"]

// };

// const secondBurger = { ...hamburger };
// secondBurger.ingredients[0] = "Salad";

// console.log(hamburger.ingredients[0]); // ?
// console.log(secondBurger.ingredients[0]); // ?


// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//RISPOSTA

//hamburger.ingredients[0] "Salad"
//secondBurger.ingredients[0] "Salad"

// In totale il numero di oggetti creati in memoria sono 3

//ESERCIZIO 3

// const hamburger = {
//   name: "Cheese Burger",
//   weight: 250,
//   maker: {
//     name: "Anonymus Chef",
//     restaurant: {
//       name: "Hyur's Burgers",
//       address: "Main Street, 123",
//       inOpem : true,
//     },
//     age: 29
//   }
// }

// const secondBurger = structuredClone(hamburger)
// const thirdBurger = structuredClone(hamburger)

// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//RISPOSTA

// In totale vengono creati in momoria 9 oggetti

// ESERCIZIO 4

// const chef = {
//   name: "Chef Hyur",
//   age: 29,
//   makeBurger: (num = 1) => {
//     console.log(`Ecco ${num} hamburger per te!`);
//   },
// }

// const restaurant = {
//   name: "Hyur's Burgers",
//   address: {
//     street: 'Main Street',
//     number: 123,
//   },
//   openingDate: new Date(2025, 3, 11),
//   isOpen: false,
// };

// Qual è il metodo migliore per clonare l’oggetto chef, e perché?
// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?

//RISPOSTA

// Il metodo migliore per Copiare l'oggetto chef è lo Spread Operator perchè permette di copiare anche i metodi presenti

// const copiaChef = { ...chef }
// console.log(copiaChef)

// Il metodo migliore per copiare l'oggetto restaurant è lo structuredClone perchè formatta il new Date nel modo corretto

// const copiaRestaurant = structuredClone(restaurant)
// console.log(copiaRestaurant)

//ESERCIZIO 5

// const hamburger = {
//   name: "Cheese Burger",
//   weight: 250,
//   maker: {
//     name: "Anonymous Chef",
//     restaurant: {
//       name: "Hyur's Burgers",
//       address: "Main Street, 123",
//       isOpen: true,
//     },
//     age: 29
//   }
// };

// const newRestaurant = { ...hamburger.maker.restaurant };
// newRestaurant.name = "Hyur's II";
// newRestaurant.address = "Second Street, 12";
// const secondBurger = { ...hamburger };
// secondBurger.maker.restaurant = newRestaurant;
// secondBurger.maker.name = "Chef Hyur";

// console.log(hamburger.maker.name); // ?
// console.log(secondBurger.maker.name); // ?
// console.log(hamburger.maker.restaurant.name); // ?
// console.log(secondBurger.maker.restaurant.name); // ?


// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//RISPOSTA

//hamburger.maker.name "Chef Hyur"
//secondBurger.maker.name "Chef Hyur"
//hamburger.maker.restaurant.name "Hyrs's II"
//secondBurger.maker.restaurant.name "Hyrs's II"

// ESERCIZIO 6

// const chef = {
//   name: "Chef Hyur",
//   age: 29,
//   makeBurger: (num = 1) => {
//     console.log(`Ecco ${num} hamburger per te!`);
//   },
//   restaurant: {
//     name: "Hyur's Burgers",
//     welcomeClient: () => {
//       console.log("Benvenuto!");
//     },
//     address: {
//       street: 'Main Street',
//       number: 123,
//       showAddress: () => {
//         console.log("Main Street 123");
//       }
//     },
//     isOpen: true,
//   }
// }


// Qual è il metodo migliore per clonare l’oggetto chef, e perché?

//RISPOSTA

//Per clonare l'oggetto Chef bisogna utilizzare più spread operator per gli oggetti annidati perchè altrimenti vengono generate copie per referenza

// const copyChef = {
//   ...chef,
//   restaurant: { ...chef.restaurant },
//   address: { ...chef.restaurant.address }
// }
// console.log(copyChef)