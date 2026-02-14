const allProducts = [
  //  PHONES
  {
    category: "Phone",
    name: "iPhone 15",
    price: 79999,
    image: "assets/Phone.AVIF",
  },
  {
    category: "Phone",
    name: "Samsung Galaxy S24",
    price: 74999,
    image:
      "https://image-us.samsung.com/us/smartphones/galaxy-s24/all-gallery/01_E3_OnlineExclusive_TitaniumBlue_Lockup_1600x1200.jpg?$product-details-jpg$?$product-details-thumbnail-jpg$",
  },
  {
    category: "Phone",
    name: "OnePlus 12",
    price: 64999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.4D36rXtqDhNT_IOtsms4rAHaHa?pid=Api&P=0&h=180",
  },
  {
    category: "Phone",
    name: "Xiaomi 14",
    price: 59999,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.RSFzBGRssEVEl44M-77RcQHaEO?pid=Api&P=0&h=180",
  },
  {
    category: "Phone",
    name: "Google Pixel 8",
    price: 70999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.ZXI_38Mg5ka5Asp3n_wcPgHaEK?pid=Api&P=0&h=180",
  },

  //  SHOES

  {
    category: "Shoes",
    name: "Nike Air Max",
    price: 8999,
    image: "https://cdna.lystit.com/photos/footshop/10146--59308143-.jpeg",
  },
  {
    category: "Shoes",
    name: "Adidas Ultraboost",
    price: 10999,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.-KXo5mugeGNlMnqCU7jMDgHaEJ?pid=Api&P=0&h=180",
  },
  {
    category: "Shoes",
    name: "Puma RS-X",
    price: 7999,
    image:
      "https://sp.yimg.com/ib/th?id=OPAC.UtU5PIlbeI9ykQ474C474&o=5&pid=21.1&w=174&h=174",
  },
  {
    category: "Shoes",
    name: "Reebok Classic",
    price: 6999,
    image:
      "https://sp.yimg.com/ib/th?id=OPAC.mKR6SuS9ZhfeWw474C474&o=5&pid=21.1&w=174&h=174",
  },

  //  WATCHES
  {
    category: "Watch",
    name: "Apple Watch Series 9",
    price: 41999,
    image:
      "https://www.apple.com/v/apple-watch-series-11/a/images/overview/welcome/hero__d4bput78wzu6_large.jpg",
  },
  {
    category: "Watch",
    name: "Samsung Galaxy Watch 6",
    price: 29999,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.NCkKUo1ZSy5Hs0fNaAuNgQHaE8?pid=Api&P=0&h=180",
  },
  {
    category: "Watch",
    name: "Fossil Gen 6",
    price: 21999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.lAWU6jfTzkydW6hvnFYAzgHaHa?pid=Api&P=0&h=180",
  },
  {
    category: "Watch",
    name: "Titan Smart Pro",
    price: 15999,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.BzOjH6sBHDYuCO5YpJgzdQHaHa?pid=Api&P=0&h=180",
  },
  {
    category: "Watch",
    name: "Casio G-Shock",
    price: 9999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP._R2I_ox6e9H1L1ngI3t2AAHaHa?pid=Api&P=0&h=180",
  },

  //  CLOTHES
  {
    category: "Clothes",
    name: "Levi's Denim Jacket",
    price: 4999,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.amW7fIDHnpjxxIkoxQNqJAHaJ4?pid=Api&P=0&h=180",
  },
  {
    category: "Clothes",
    name: "H&M Casual T-Shirt",
    price: 999,
    image:
      "https://sp.yimg.com/ib/th?id=OPAC.4ff63yUAhR26Zg474C474&o=5&pid=21.1&w=174&h=174",
  },
  {
    category: "Clothes",
    name: "Zara Slim Fit Shirt",
    price: 2499,
    image:
      "https://up.yimg.com/ib/th/id/OIP.nqzVxFDx0SFNLKRBP3lJlQHaLH?pid=Api&rs=1&c=1&qlt=95&w=80&h=120",
  },
  {
    category: "Clothes",
    name: "Roadster Jeans",
    price: 1999,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.Mwpv-901QfebIlz5_ryebQHaJ4?pid=Api&P=0&h=180",
  },
  {
    category: "Clothes",
    name: "Nike Hoodie",
    price: 3499,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.Iz0jCNcdM8Y1Yx5ckmXL0gHaJZ?pid=Api&P=0&h=180",
  },
];

const phones = [
  {
    category: "Phone",
    name: "iPhone 15",
    price: 79999,
    image: "assets/Phone.AVIF",
  },
  {
    category: "Phone",
    name: "Samsung Galaxy S24",
    price: 74999,
    image:
      "https://image-us.samsung.com/us/smartphones/galaxy-s24/all-gallery/01_E3_OnlineExclusive_TitaniumBlue_Lockup_1600x1200.jpg?$product-details-jpg$?$product-details-thumbnail-jpg$",
  },
  {
    category: "Phone",
    name: "OnePlus 12",
    price: 64999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.4D36rXtqDhNT_IOtsms4rAHaHa?pid=Api&P=0&h=180",
  },
  {
    category: "Phone",
    name: "Xiaomi 14",
    price: 59999,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.RSFzBGRssEVEl44M-77RcQHaEO?pid=Api&P=0&h=180",
  },
  {
    category: "Phone",
    name: "Google Pixel 8",
    price: 70999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.ZXI_38Mg5ka5Asp3n_wcPgHaEK?pid=Api&P=0&h=180",
  },
];

const shoes = [
  {
    category: "Shoes",
    name: "Nike Air Max",
    price: 8999,
    image: "https://cdna.lystit.com/photos/footshop/10146--59308143-.jpeg",
  },
  {
    category: "Shoes",
    name: "Adidas Ultraboost",
    price: 10999,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.-KXo5mugeGNlMnqCU7jMDgHaEJ?pid=Api&P=0&h=180",
  },
  {
    category: "Shoes",
    name: "Puma RS-X",
    price: 7999,
    image:
      "https://sp.yimg.com/ib/th?id=OPAC.UtU5PIlbeI9ykQ474C474&o=5&pid=21.1&w=174&h=174",
  },
  {
    category: "Shoes",
    name: "Reebok Classic",
    price: 6999,
    image:
      "https://sp.yimg.com/ib/th?id=OPAC.mKR6SuS9ZhfeWw474C474&o=5&pid=21.1&w=174&h=174",
  },
];

const watches = [
  {
    category: "Watch",
    name: "Apple Watch Series 9",
    price: 41999,
    image:
      "https://www.apple.com/v/apple-watch-series-11/a/images/overview/welcome/hero__d4bput78wzu6_large.jpg",
  },
  {
    category: "Watch",
    name: "Samsung Galaxy Watch 6",
    price: 29999,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.NCkKUo1ZSy5Hs0fNaAuNgQHaE8?pid=Api&P=0&h=180",
  },
  {
    category: "Watch",
    name: "Fossil Gen 6",
    price: 21999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.lAWU6jfTzkydW6hvnFYAzgHaHa?pid=Api&P=0&h=180",
  },
  {
    category: "Watch",
    name: "Titan Smart Pro",
    price: 15999,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.BzOjH6sBHDYuCO5YpJgzdQHaHa?pid=Api&P=0&h=180",
  },
  {
    category: "Watch",
    name: "Casio G-Shock",
    price: 9999,
    image:
      "https://tse2.mm.bing.net/th/id/OIP._R2I_ox6e9H1L1ngI3t2AAHaHa?pid=Api&P=0&h=180",
  },
];

const clothes = [
  {
    category: "Clothes",
    name: "Levi's Denim Jacket",
    price: 4999,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.amW7fIDHnpjxxIkoxQNqJAHaJ4?pid=Api&P=0&h=180",
  },
  {
    category: "Clothes",
    name: "H&M Casual T-Shirt",
    price: 999,
    image:
      "https://sp.yimg.com/ib/th?id=OPAC.4ff63yUAhR26Zg474C474&o=5&pid=21.1&w=174&h=174",
  },
  {
    category: "Clothes",
    name: "Zara Slim Fit Shirt",
    price: 2499,
    image:
      "https://up.yimg.com/ib/th/id/OIP.nqzVxFDx0SFNLKRBP3lJlQHaLH?pid=Api&rs=1&c=1&qlt=95&w=80&h=120",
  },
  {
    category: "Clothes",
    name: "Roadster Jeans",
    price: 1999,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.Mwpv-901QfebIlz5_ryebQHaJ4?pid=Api&P=0&h=180",
  },
  {
    category: "Clothes",
    name: "Nike Hoodie",
    price: 3499,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.Iz0jCNcdM8Y1Yx5ckmXL0gHaJZ?pid=Api&P=0&h=180",
  },
];

export { allProducts, phones, shoes, watches, clothes };
