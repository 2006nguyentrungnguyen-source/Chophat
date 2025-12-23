import type { Product } from "@/types/product";

const COLORS = ["Đen", "Trắng", "Xanh", "Be", "Nâu"];
const SIZES = ["S", "M", "L", "XL"];
const BRANDS = ["Acme", "Contoso", "Umbra", "Nova"];

const CUSTOM_NAMES = [
"Phin Sữa Đá",
"Phin Đen Đá",
"Phin Sữa Nóng",
"Phin Đen Nóng",
"Bạc Xỉu",
"Bạc Xỉu Đá",
"Cà Phê Sữa Đá",
"Cà Phê Đen Đá",
"Cà Phê Sữa Nóng",
"Cà Phê Đen Nóng",
"Latte Nóng",
"Latte Đá",
"Cappuccino",
"Americano",
"Espresso",
"Caramel Macchiato",
"Mocha",
"Trà Sen Vàng",
"Trà Sen Vàng Củ Năng",
"Trà Thạch Đào",
"Trà Thanh Đào",
"Trà Xanh Đậu Đỏ",
"Trà Xanh Latte",
"Trà Đào Cam Sả",
"Freeze Trà Xanh",
"Freeze Socola",
"Freeze Cà Phê",
"Freeze Caramel",
"Chanh Đá Xay",
"Sinh Tố Việt Quất",
"Sinh Tố Xoài",
"Sinh Tố Dâu",
"Sinh Tố Chuối",
"Sinh Tố Bơ",
"Bánh Mì Thịt Nướng",
"Bánh Mì Xíu Mại",
"Bánh Mì Gà Xé",
"Bánh Mì Chả Lụa",
"Bánh Tiramisu",
"Bánh Mousse Socola",
"Bánh Phô Mai",
"Bánh Chuối",
"Bánh Caramel",
"Bánh Chocolate",
"Bánh Brownie",
"Bánh Su Kem",
"Bánh Croissant",
"Bánh Muffin",
"Bánh Matcha",
];

export const PRODUCTS: Product[] = Array.from({ length: 50 }, (_, i) => {
  const n = i + 1;
  const title = CUSTOM_NAMES[i] ?? `Sản phẩm #${n}`; 
  const slug = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
  return {
    _id: `p${n}`,
    title,
    slug,
    price: (Math.floor(Math.random() * 4) + 3) * 10000,


    images: [`/anh/${ i + 1 <=50 ? i + 1:"placeholder"}.jpg`],
    stock: n % 7 === 0 ? 0 : ((n * 3) % 21) + 1,
    rating: (n % 5) + 1,
    brand: BRANDS[n % BRANDS.length],
    variants: [{ color: COLORS[n % COLORS.length], size: SIZES[n % SIZES.length] }],
    description: "Mô tả ngắn cho sản phẩm.",
    category: n % 2 ? "fashion" : "accessories",
  } satisfies Product;
});






