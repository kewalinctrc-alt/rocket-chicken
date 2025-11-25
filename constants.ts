import { Drumstick, Flame, ChefHat, Truck, ShoppingCart, Bike } from 'lucide-react';

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Original Crispy Chicken",
    thaiName: "ไก่ทอดกรอบคลาสสิก",
    description: "เน้นความกรอบนาน สีทองสวย และรสชาติเค็มมันแบบดั้งเดิม",
    cogs: 56.20,
    price: 189,
    color: "bg-orange-100 text-orange-800",
    icon: Drumstick
  },
  {
    id: 2,
    name: "Rocket Glaze",
    thaiName: "ไก่ทอดสไตล์เกาหลี",
    description: "เกาหลีฟิวชั่นไทย คลุกซอสเผ็ดเกาหลี ความเผ็ดระดับสุดยอด (X2)",
    cogs: 62.95,
    price: 219,
    color: "bg-red-100 text-red-800",
    icon: Flame
  },
  {
    id: 3,
    name: "Thai Spicy Chicken",
    thaiName: "ไก่ทอดสไตล์ไทย (ลาบ)",
    description: "รสลาบ แซ่บ ซี๊ด สไตล์ไทย หอมกลิ่นสมุนไพรข้าวคั่ว",
    cogs: 59.95,
    price: 209,
    color: "bg-green-100 text-green-800",
    icon: ChefHat
  },
  {
    id: 4,
    name: "Chipotle Fire Chicken",
    thaiName: "ไก่ทอดสไตล์แม็กซิกัน",
    description: "รสชาติเผ็ดร้อน เปรี้ยวอมหวาน สไตล์แม็กซิกัน เสิร์ฟพร้อม Dip",
    cogs: 59.20,
    price: 199,
    color: "bg-yellow-100 text-yellow-800",
    icon: Flame
  }
];

export const BUSINESS_MODELS = [
  {
    id: 'truck',
    title: "Food Truck",
    priceRange: "260,500 บาท",
    description: "รถยนต์ดัดแปลงเต็มรูปแบบ พร้อมระบบน้ำไฟและอุปกรณ์ครัวครบครัน",
    specs: [
      "ราคารวมโครงสร้างและอุปกรณ์ ~260,500 บาท",
      "รวมระบบไฟ 1 เฟส 32 แอมป์",
      "รวมปั๊มน้ำและถังเก็บน้ำดี/เสีย",
      "เคาน์เตอร์สแตนเลสและตู้แช่แข็ง"
    ],
    icon: Truck
  },
  {
    id: 'cart',
    title: "Food Cart",
    priceRange: "7,500 - 9,500 บาท",
    description: "รถเข็นขนาดกะทัดรัด สำหรับเริ่มต้นธุรกิจในพื้นที่จำกัด",
    specs: [
      "Size M (120cm): 7,500 บาท",
      "Size L (160cm): 9,500 บาท",
      "มีหลังคาผ้าใบหรือเมทัลชีท",
      "ราคาไม่รวมอุปกรณ์ตกแต่ง"
    ],
    icon: ShoppingCart
  },
  {
    id: 'bike',
    title: "Food Bike",
    priceRange: "เริ่มต้น 18,000 บาท",
    description: "รถจักรยานยนต์พ่วงข้าง เคลื่อนที่สะดวก เข้าถึงชุมชนง่าย",
    specs: [
      "พ่วงข้างโครงเหล็ก: 18,000 บาท",
      "หม้อทอดแก๊ส 2 อ่าง: 6,150 บาท",
      "ตู้โชว์อาหาร 2 ชั้น: 3,500 บาท",
      "รวมระบบแก๊สและไฟส่องสว่าง"
    ],
    icon: Bike
  }
];

export const EVENT_DEFAULTS = {
    targetRevenue: 40000,
    avgSellingPrice: 204,
    cogsPerSet: 59.53,
    fixedCost: 5000,
    chickenPerSetKg: 0.2,
    staffWage: 400
};