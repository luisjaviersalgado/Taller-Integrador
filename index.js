const { Usuario, UsuarioVIP } = require("./usuario");
const { Producto, ProductoDigital } = require("./producto");

const user1 = new Usuario("Luis Javier Salgado", "luisjaviersalgadoguzman@gmail.com");
const user2 = new Usuario("Abdra Garcia", "abdra.garcia@gmail.com", "admin");
const user3 = new UsuarioVIP("Thomas Salgado", "thomas.salgado@gmail.com", "Gold");

const prod1 = new Producto("Laptop", 3000000, "Tecnologia");
const prod2 = new Producto("Silla", 50000, "Hogar");
const prod3 = new ProductoDigital("Curso JS", 1000000, "mensual");
const prod4 = new ProductoDigital("Ebook", 50000, "de por vida");

console.log(user1.desactivar());

const precioConDescuento = prod1.aplicarDescuento(20);
console.log("\n--- Descuento ---");
console.log("Precio con descuento (Laptop):", precioConDescuento);

console.log("\n--- Productos ---");
console.log(prod1.tarjeta());
console.log(prod2.tarjeta());
console.log(prod3.tarjeta());
console.log(prod4.tarjeta());

console.log("\n--- Usuarios ---");
console.log(user1.resumen());
console.log(user2.resumen());
console.log(user3.resumen());

console.log("\n--- Saludos ---");
console.log(user1.saludo());
console.log(user2.saludo());
console.log(user3.saludo());

console.log("\n--- Beneficios VIP ---");
console.log(user3.beneficios());

const carrito = [prod1, prod2, prod3];
console.log("\n--- Carrito ---");
carrito.forEach((producto) => console.log(producto.tarjeta()));