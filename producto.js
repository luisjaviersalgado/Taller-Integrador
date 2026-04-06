class Producto {
  constructor(nombre, precio, categoria) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
  }

  calcularTotal() {
    return this.precio * 1.19;
  }

  aplicarDescuento(porcentaje) {
    return this.precio - (this.precio * porcentaje) / 100;
  }

  resumen() {
    return `Nombre: ${this.nombre} | Categoria: ${this.categoria} | Precio: ${this.precio}`;
  }

  tarjeta() {
    return `${this.nombre} | Categoria: ${this.categoria} | Total con IVA: ${this.calcularTotal()}`;
  }
}

class ProductoDigital extends Producto {
  constructor(nombre, precio, licencia) {
    super(nombre, precio, "Digital");
    this.licencia = licencia;
  }

  calcularTotal() {
    return this.precio;
  }

  tarjeta() {
    return `${this.nombre} | Categoria: ${this.categoria} | Licencia: ${this.licencia} | Total: ${this.calcularTotal()}`;
  }
}

module.exports = {
  Producto,
  ProductoDigital
};