/* Dado el nombre y el ingreso de varias personas. Determinar e imprimir: el monto del ingreso menor y el ingreso promedio.
Se dispone de los siguientes datos de varias personas: (nombre, ingreso) (Mary, 150), (José, 135), (Carlos, 160), (Pedro, 75)

Monto del ingreso menor: 75$
Ingreso promedio: 130$
*/

import Cl_Persona from "./Cl_Persona.js";
import Cl_Empresa from "./Cl_Empresa.js";

let persona1: Cl_Persona = new Cl_Persona("Mary", 150);
let persona2: Cl_Persona = new Cl_Persona("Jose", 135);
let persona3: Cl_Persona = new Cl_Persona("Carlos", 160);
let persona4: Cl_Persona = new Cl_Persona("Pedro", 75);
let empresa: Cl_Empresa = new Cl_Empresa();

empresa.procesarPersona(persona1);
empresa.procesarPersona(persona2);
empresa.procesarPersona(persona3);
empresa.procesarPersona(persona4);

let salida: HTMLElement | null = document.getElementById("salida");
if(salida){
    salida.innerHTML += `<p>Monto del menor ingreso: $${empresa.menorIngreso()}</p>
                         <p>Ingreso Promedio: $${empresa.ingresoPromedio()}</p>`;
}
else{
    console.log("No se encontro el elemento con el id 'salida'");
}

