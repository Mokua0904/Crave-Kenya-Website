/**
 * Full Crave Kenya - Kilimani Menu.
 * Prices are in Kenyan Shillings (KES).
 */

export type MenuTag = "bestseller" | "chef" | "spicy" | "new";

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  /** Optional second price, e.g. half / full portions. */
  priceNote?: string;
  tags?: MenuTag[];
  image?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  description: string;
  items: MenuItem[];
};

export const tagLabels: Record<MenuTag, string> = {
  bestseller: "Bestseller",
  chef: "Chef’s Special",
  spicy: "Spicy",
  new: "New",
};

export const menu: MenuCategory[] = [
  {
    id: "mains",
    name: "Main Course",
    description: "Hearty meals and our most popular signature dishes.",
    items: [
      { 
        name: "Beef BBQ Sandwich", 
        description: "Tender beef loaded with smoky BBQ flavor, served with our house slaw.", 
        price: 1400, 
        tags: ["bestseller"],
        image: "/images/beef-bbq.jpg" 
      },
      { 
        name: "Chicken Alfredo", 
        description: "Creamy pasta with sautéed mushrooms and perfectly cooked chicken.", 
        price: 1600, 
        tags: ["bestseller"],
        image: "/images/chicken-alfredo.jpg"
      },
      { 
        name: "Black Kebab", 
        description: "Our signature house kebab, perfectly spiced and grilled to perfection.", 
        price: 1500, 
        tags: ["chef"] 
      },
      { 
        name: "Grilled Beef Steak", 
        description: "Juicy, perfectly grilled steak cooked to your liking, served with fries.", 
        price: 2200 
      },
      { 
        name: "The Crave Burger", 
        description: "Our signature beef burger with cheese, fresh lettuce, and special sauce.", 
        price: 1300 
      },
      { 
        name: "Pico de Gallo", 
        description: "Fresh, zesty salsa made with tomatoes, onions, and cilantro.", 
        price: 600 
      }
    ],
  },
  {
    id: "starters",
    name: "Starters & Sides",
    description: "Perfect bites to share while you wait for the main event.",
    items: [
      { 
        name: "Loaded Fries", 
        description: "Crispy golden fries generously loaded with cheese, beef, and our signature sauce.", 
        price: 950, 
        tags: ["bestseller"] 
      },
      { 
        name: "French Fries", 
        description: "Classic, crispy, and perfectly salted.", 
        price: 450 
      }
    ],
  },
  {
    id: "shakes",
    name: "Signature Shakes & Drinks",
    description: "Famous for our towering shakes and refreshing coolers.",
    items: [
      { 
        name: "Lotus Freakshake", 
        description: "An indulgent, over-the-top milkshake experience with Lotus Biscoff.", 
        price: 1100, 
        tags: ["bestseller"],
        image: "/images/lotus-freakshake.jpg"
      },
      { 
        name: "Passion Mojito", 
        description: "A refreshing, tropical twist on a classic mojito made with fresh passion fruit.", 
        price: 850, 
        tags: ["bestseller"],
        image: "/images/passion-mojito.jpg"
      },
      { 
        name: "Classic Milkshake", 
        description: "Choose from vanilla, chocolate, or strawberry.", 
        price: 800 
      },
      { 
        name: "Fresh Juice", 
        description: "Ask your server for today's fresh seasonal selection.", 
        price: 550 
      },
      { 
        name: "House Cocktail", 
        description: "Our special signature cocktail crafted by the bar.", 
        price: 1200 
      },
      { 
        name: "Cappuccino", 
        description: "Freshly brewed espresso with perfectly steamed milk foam.", 
        price: 450 
      }
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Something sweet to end a memorable meal.",
    items: [
      { 
        name: "Slice of Cake", 
        description: "A generous slice from our daily selection of freshly baked cakes.", 
        price: 550 
      },
      { 
        name: "Classic Waffle", 
        description: "Golden waffle served with maple syrup and a dusting of powdered sugar.", 
        price: 850 
      }
    ],
  },
];