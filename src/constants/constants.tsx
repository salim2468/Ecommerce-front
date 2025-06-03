import facebook from "../assets/facebook.png";
import tiktok from "../assets/tik-tok.png";
import instagram from "../assets/instagram.png";
import men from "../assets/man.png";
import women from "../assets/human.png";
import all from "../assets/couple.png";

export const SOCIAL_LINKS = [
  {
    url: "https://facebook.com",
    name: "Facebook",
    icon: facebook,
  },
  {
    url: "https://instagram.com",
    name: "Instagram",
    icon: instagram,
  },
  {
    url: "https://tiktok.com",
    name: "Tiktok",
    icon: tiktok,
  },
];

export const CATEGORY_ICON = {
  Men: men,
  Women: women,
  All: all,
};

export const TAB_ITEMS_PRODUCT_DETAIL = [
  "Product",
  "ProductAttribute",
  "Images",
  "Comments & Ratings",
];

export const LOGIN_IMG =
  "https://plus.unsplash.com/premium_photo-1672883552013-506440b2f11c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZGVhbHMlMjBzaG9waW5nfGVufDB8fDB8fHww";


export const ORDER_STATUS = [
  {
    value: 'pending',
    title: 'PENDING'
  },
  {
    value: 'shipped',
    title: 'SHIPPED'
  },
  {
    value: 'delivered',
    title: 'DELIVERED'
  },
  {
    value: 'cancelled',
    title: 'CANCELED'
  }
];