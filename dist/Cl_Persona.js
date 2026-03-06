export default class Cl_Persona {
    constructor(nombre, ingreso) {
        this._nombre = "";
        this._ingreso = 0;
        this.nombre = nombre;
        this.ingreso = ingreso;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set ingreso(i) {
        this._ingreso = +i;
    }
    get ingreso() {
        return this._ingreso;
    }
}
