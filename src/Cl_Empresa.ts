import Cl_Persona from "./Cl_Persona.js";

export default class Cl_Empresa{
    private acIngreso: number = 0;
    private cntPersona: number = 0;
    private menor: number = Infinity;
    constructor(){}

    procesarPersona(per: Cl_Persona): void {
        this.acIngreso += per.ingreso
        this.cntPersona++
        if(per.ingreso < this.menor){
            this.menor = per.ingreso
        }
    }

    ingresoPromedio(): number {
        return this.acIngreso / this.cntPersona;
    }

    menorIngreso(): number {
        return this.menor;
    }
}