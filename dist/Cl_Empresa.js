export default class Cl_Empresa {
    constructor() {
        this.acIngreso = 0;
        this.cntPersona = 0;
        this.menor = Infinity;
    }
    procesarPersona(per) {
        this.acIngreso += per.ingreso;
        this.cntPersona++;
        if (per.ingreso < this.menor) {
            this.menor = per.ingreso;
        }
    }
    ingresoPromedio() {
        return this.acIngreso / this.cntPersona;
    }
    menorIngreso() {
        return this.menor;
    }
}
