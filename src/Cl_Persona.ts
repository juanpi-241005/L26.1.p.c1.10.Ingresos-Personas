export default class Cl_Persona {
    private _nombre: string = "";
    private _ingreso: number = 0;

    constructor(nombre: string, ingreso: number){
        this.nombre = nombre;
        this.ingreso = ingreso;
    }

    set nombre(n: string){
        this._nombre = n;
    }
    get nombre(): string{
        return this._nombre;
    }

    set ingreso(i: number){
        this._ingreso = +i;
    }
    get ingreso(): number{
        return this._ingreso;
    }
}