import men_1 from "./men_1.jpeg";
import men_2 from "./men_2.jpg";
import men_3 from "./men_3.jpg";
import men_4 from "./men_4.jpg";
import men_5 from "./men_5.jpeg";
import men_6 from "./men_6.jpg";

import women_1 from "./women_1.jpg";
import women_2 from "./women_2.jpg";
import women_3 from "./women_3.jpg";
import women_4 from "./women_4.jpg";
import women_5 from "./women_5.jpg";
import women_6 from "./women_6.jpeg";
import women_7 from "./women_7.jpeg";
import women_8 from "./women_8.jpeg";

import kid_1 from "./kid_1.jpg";
import kid_2 from "./kid_2.jpg";
import kid_3 from "./kid_3.jpeg";
import kid_4 from "./kid_4.jpg";
import kid_5 from "./kid_5.jpg";
import kid_6 from "./kid_6.jpg";
import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import rating_starts from './rating_starts.png'

export const assets={
    rating_starts,
    add_icon_green,
    add_icon_white,
    remove_icon_red,
   
}

export const Category_List = [
  { category_name: "Mens", category_image: men_1 },
  { category_name: "Womens", category_image: women_6 },
  { category_name: "Kids", category_image: kid_3 }
];

export const clothes_list = [
  {
    _id: "1",
    name: "Casual Checked Shirt",
    image: men_1,
    price: 799,
    rating: 4.4,
    description: "Soft cotton slim-fit white shirt, perfect for casual wear.",
    category: "Mens"
  },
  {
    _id: "2",
    name:"Brown PartyWear Shirt",
    image: men_2,
    price: 1199,
    rating: 4.6,
    description: "Regular-fit part wear shirt everyday comfort.",
    category: "Mens"
  },
  {
    _id: "3",
    name: "Blue Casual Shirt",
    image: men_3,
    price: 699,
    rating: 4.8,
    description: "Premium Blue Casual Shirt events and party.",
    category: "Mens"
  },
  {
    _id: "4",
    name: "Part Wear T-Shirt",
    image: men_4,
    price: 699,
    rating: 4.5,
    description: "Casual slim-fit cotton checked T-shirt for outings.",
    category: "Mens"
  },
  {
    _id: "5",
    name: "Casual Red Checked Shirt",
    image: men_5,
    price: 899,
    rating: 4.7,
    description: "Stylish Casual Checked Shirt for events.",
    category: "Mens"
  },
  {
    _id: "6",
    name: "Biege Pants",
    image: men_6,
    price: 899,
    rating: 4.3,
    description: "Comfortable pants for office and casual wear.",
    category: "Mens"
  },

  // ---------------- Womens ----------------
  {
    _id: "7",
    name: "Floral Breeze Palazzo",
    image: women_1,
    price: 499,
    rating: 4.5,
    description: "Soft-flowing palazzo with a floral touch, perfect for brunch or casual evenings.",
    category: "Womens"
  },
  {
    _id: "8",
    name: "Golden Luxe Satin Shirt",
    image: women_2,
    price: 999,
    rating: 4.7,
    description: "Elegant satin shirt with a glossy finish that adds charm to any occasion.",
    category: "Womens"
  },
  {
    _id: "9",
    name: "Plaid Charm Kurti",
    image: women_3,
    price: 799,
    rating: 4.6,
    description: "Trendy cotton kurti in vibrant checks, made for comfort and style.",
    category: "Womens"
  },
  {
    _id: "10",
    name: "Violet Aura Tee Dress",
    image: women_4,
    price: 599,
    rating: 4.8,
    description: "Relaxed-fit t-shirt dress in royal purple, styled for everyday chic.",
    category: "Womens"
  },
  {
    _id: "11",
    name: "Palm Paradise Tee",
    image: women_5,
    price: 1199,
    rating: 4.3,
    description: "Casual cotton tee with tropical print — effortless holiday vibes.",
    category: "Womens"
  },
  {
    _id: "12",
    name: "Wine Elegance Top",
    image: women_6,
    price: 699,
    rating: 4.4,
    description: "Graceful short kurti in deep wine shade, ideal for semi-formal outings.",
    category: "Womens"
  },
  {
    _id: "13",
    name: "Midnight Chic Blouse",
    image: women_7,
    price: 999,
    rating: 4.7,
    description: "Modern black puff-sleeve blouse that blends minimalism with sophistication.",
    category: "Womens"
  },
  {
    _id: "14",
    name: "Jet Black Classic Kurti",
    image: women_8,
    price: 899,
    rating: 4.5,
    description: "Timeless black kurti with button-down detail — simple yet powerful.",
    category: "Womens"
  },

  // ---------------- Kids ----------------
  {
    _id: "15",
    name: "Cartoon Splash Tee",
    image: kid_1,
    price: 599,
    rating: 4.3,
    description: "Playful cotton tee with colorful cartoon prints — perfect for everyday adventures.",
    category: "Kids"
  },
  {
    _id: "16",
    name: "Mini Explorer Denim Set",
    image: kid_2,
    price: 699,
    rating: 4.4,
    description: "Soft and durable denim shirt with shorts — designed for curious little adventurers.",
    category: "Kids"
  },
  {
    _id: "17",
    name: "Cozy Winter Partwear",
    image: kid_3,
    price: 999,
    rating: 4.5,
    description: "Warm fleece hoodie with matching joggers — keeps kids snug all season long.",
    category: "Kids"
  },
  {
    _id: "18",
    name: "Doodle Party Joggers",
    image: kid_4,
    price: 599,
    rating: 4.6,
    description: "Trendy joggers with graffiti-style doodles — ideal for parties and playtime.",
    category: "Kids"
  },
  {
    _id: "19",
    name: "Plum Puff Jacket",
    image: kid_5,
    price: 899,
    rating: 4.4,
    description: "Lightweight padded jacket in a bold plum shade — stylish warmth for chilly days.",
    category: "Kids"
  },
  {
    _id: "20",
    name: "Adventure Tees (Pack of 4)",
    image: kid_6,
    price: 1199,
    rating: 4.5,
    description: "Vibrant printed t-shirts for everyday wear — comfort meets fun in every color.",
    category: "Kids"
  }
];
