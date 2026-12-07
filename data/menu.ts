// data/menu.ts

export type Category = {
  name: string;
  description: string;
  image: string;
};

export type MenuItem = {
  id: number;
  name: string;
  category: string; // must match a Category name exactly
  price: number; // store the number, add "Rs." when displaying
  description: string;
  image?: string | null;
};

export const categories: Category[] = [
  {
    name: "Pizza",
    description: "Hot & Cheesy",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    name: "Coffee",
    description: "hot and cozy coffee",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Sandwiches",
    description: "Stacked Fresh",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
  },
  {
    name: "Rolls",
    description: "Wrapped & Ready",
    image:
      "https://images.unsplash.com/photo-1626242108323-cc46c98acdea?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", // TODO: add a rolls photo
  },
  {
    name: "Tea",
    description: "A Warm Embrace",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600",
  },
  {
    name: "Cold Drinks",
    description: "Cool & Refreshing",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
  },
];

export const menuItems: MenuItem[] = [
  // Pizza
  {
    id: 1,
    name: "Chicken Tikka Pizza",
    category: "Pizza",
    price: 1200,
    description: "Smoky tikka chicken, onions, mozzarella",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 2,
    name: "Fajita Pizza",
    category: "Pizza",
    price: 1200,
    description: "Chicken fajita, capsicum, olives, cheese",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    id: 3,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 1300,
    description: "Loaded with pepperoni and melted cheese",
  },
  {
    id: 4,
    name: "Cheese Lover Pizza",
    category: "Pizza",
    price: 1000,
    description: "Three cheeses on a golden crust",
  },

  // Sandwiches
  {
    id: 5,
    name: "Club Sandwich",
    category: "Sandwiches",
    price: 650,
    description: "Chicken, egg, lettuce and tomato, triple layered",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
  },
  {
    id: 6,
    name: "Chicken Mayo Sandwich",
    category: "Sandwiches",
    price: 450,
    description: "Creamy shredded chicken on soft bread",
  },
  {
    id: 7,
    name: "Grilled Chicken Sandwich",
    category: "Sandwiches",
    price: 550,
    description: "Grilled chicken, cheese, house sauce",
  },
  {
    id: 8,
    name: "Zinger Sandwich",
    category: "Sandwiches",
    price: 600,
    description: "Crispy zinger fillet with mayo and lettuce",
  },

  // Rolls
  {
    id: 9,
    name: "Chicken Paratha Roll",
    category: "Rolls",
    price: 350,
    description: "Juicy chicken wrapped in a flaky paratha",
  },
  {
    id: 10,
    name: "Zinger Roll",
    category: "Rolls",
    price: 400,
    description: "Crispy zinger strips, sauce, crunchy salad",
  },
  {
    id: 11,
    name: "Beef Kebab Roll",
    category: "Rolls",
    price: 380,
    description: "Seekh kebab, onions, chutney",
  },
  {
    id: 12,
    name: "Malai Boti Roll",
    category: "Rolls",
    price: 420,
    description: "Creamy malai boti with mint sauce",
  },

  // Tea
  {
    id: 13,
    name: "Doodh Patti",
    category: "Tea",
    price: 150,
    description: "Classic strong milk tea",
  },
  {
    id: 14,
    name: "Karak Chai",
    category: "Tea",
    price: 200,
    description: "Thick, bold, slow-brewed tea",
    image:
      "https://images.unsplash.com/photo-1683533698971-dcc5e19cb0f1?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 15,
    name: "Kashmiri Chai",
    category: "Tea",
    price: 250,
    description: "Pink tea with nuts and a creamy finish",
  },
  {
    id: 16,
    name: "Green Tea",
    category: "Tea",
    price: 120,
    description: "Light and refreshing",
  },

  // Cold Drinks
  {
    id: 17,
    name: "Mint Margarita",
    category: "Cold Drinks",
    price: 300,
    description: "Fresh mint, lemon, soda",
  },
  {
    id: 18,
    name: "Fresh Lime",
    category: "Cold Drinks",
    price: 200,
    description: "Sweet and salty lime cooler",
  },
  {
    id: 19,
    name: "Iced Tea",
    category: "Cold Drinks",
    price: 280,
    description: "Chilled peach iced tea",
  },
  {
    id: 20,
    name: "Cold Drink (500ml)",
    category: "Cold Drinks",
    price: 120,
    description: "Pepsi, 7Up or Mirinda",
  },
  {
    id: 21,
    name: "Espresso",
    category: "Coffee",
    price: 200,
    description: "Best coffee ever",
    image:
      "https://plus.unsplash.com/premium_photo-1674327105074-46dd8319164b?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

// Favorites just point to item ids, so the price stays in one place
export const favoriteIds: number[] = [1, 5, 14, 21];
