class Usuario {
  constructor(nombre, email, rol = "cliente") {
    this.nombre = nombre;
    this.email = email;
    this.rol = rol;
    this.activo = true;
  }

  saludo() {
    return `Hola soy ${this.nombre} y mi rol es ${this.rol}`;
  }

  desactivar() {
    this.activo = false;
    return `El usuario ${this.nombre} ha sido desactivado`;
  }

  resumen() {
    return `Nombre: ${this.nombre} | Email: ${this.email} | Rol: ${this.rol} | Estado: ${this.activo ? "Activo" : "Inactivo"}`;
  }
}

class UsuarioVIP extends Usuario {
  constructor(nombre, email, membresia) {
    super(nombre, email, "cliente VIP");
    this.membresia = membresia;
  }

  saludo() {
    return `${super.saludo()} | Membresia: ${this.membresia}`;
  }

  beneficios() {
    return `El usuario VIP (${this.membresia}) tiene acceso a descuentos exclusivos y soporte prioritario.`;
  }
}

module.exports = {
  Usuario,
  UsuarioVIP
};