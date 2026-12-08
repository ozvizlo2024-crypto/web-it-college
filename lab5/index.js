import { Product } from "./models/Product.js";
import { Customer } from "./models/Customer.js";
import { Order } from "./models/Order.js";
import { Course } from "./models/Course.js";
import { Teacher } from "./models/Teacher.js";
import { Student } from "./models/Student.js";

// Варіант 2: Онлайн-магазин
const ultrabook = new Product("Ультрабук ASUS Zenbook 14", 39500, "Ноутбуки");
const webcam = new Product("Вебкамера Logitech Brio 4K", 5400, "Аксесуари");
const headset = new Product("Гарнітура HyperX Cloud III", 4100, "Аудіо");

const buyer = new Customer("Олександр Звізло", "o.zvizlo@itcollege.lviv.ua");
const orderA = new Order(301, [ultrabook, webcam]);
const orderB = new Order(302, [headset]);

buyer.addOrder(orderA);
buyer.addOrder(orderB);

console.log("=== Варіант 2: Онлайн-магазин ===");
console.log(ultrabook.getInfo());
console.log(webcam.getInfo());
console.log(headset.getInfo());
console.log(buyer.getInfo());
console.log(buyer.viewOrders());

// Варіант 1: Система управління курсами
const lecturer = new Teacher("Тарас Миколайович", 36);
const webDev = new Course("Web-програмування");
const netCourse = new Course("Комп'ютерні мережі");

lecturer.addCourse(webDev);
lecturer.addCourse(netCourse);

const st1 = new Student("Олександр Звізло", 19);
const st2 = new Student("Роман Мельник", 19);

st1.enrollCourse(webDev);
st1.enrollCourse(netCourse);
st2.enrollCourse(webDev);

console.log("\n=== Варіант 1: Система управління курсами ===");
console.log(lecturer.getInfo());
console.log(st1.getInfo());
console.log(st2.getInfo());
console.log(webDev.getInfo());
console.log(netCourse.getInfo());

if (typeof document !== "undefined") {
  const shopEl = document.getElementById("store-log");
  if (shopEl) {
    shopEl.textContent = [
      "Каталог товарів:",
      `  • ${ultrabook.getInfo()}`,
      `  • ${webcam.getInfo()}`,
      `  • ${headset.getInfo()}`,
      "",
      `Клієнт: ${buyer.getInfo()}`,
      "",
      "Історія замовлень:",
      buyer.viewOrders()
    ].join("\n");
  }

  const courseEl = document.getElementById("courses-log");
  if (courseEl) {
    courseEl.textContent = [
      lecturer.getInfo(),
      "",
      "Учасники:",
      `  • ${st1.getInfo()}`,
      `  • ${st2.getInfo()}`,
      "",
      "Статус курсів:",
      `  • ${webDev.getInfo()}`,
      `  • ${netCourse.getInfo()}`
    ].join("\n");
  }
}
