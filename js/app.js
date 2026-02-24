const d=document;
const egresos=[];
const ingresos=[];

/*const egresos = [
    new Egreso('Renta', 4000),
    new Egreso('Ropa', 800),
    new Egreso('Regalo', 1100)
];*/
/*const ingresos = [
    new Ingreso('Salario', 20000),
    new Ingreso('Venta auto', 50000),
    new Ingreso('Venta Bici', 2000)
];*/

/*let ingresos = [9000, 400];
let egresos = [900, 400];*/


const cargarCabecero = () => {
    
    let presupuesto = totalIngresos() - totalEgresos();
    let porcentajeEgreso = totalIngresos() === 0
    ? 0
    : totalEgresos() / totalIngresos();
    document.getElementById("presupuesto").innerHTML = formatoMoneda(presupuesto);
    document.getElementById("porcentaje").innerHTML = formatoPorcentaje(porcentajeEgreso);
    document.getElementById("ingresos").innerHTML = formatoMoneda(totalIngresos());
    document.getElementById("egresos").innerHTML = formatoMoneda(totalEgresos());


    console.log(formatoMoneda(presupuesto));
    console.log(formatoPorcentaje(porcentajeEgreso));
    console.log(formatoMoneda(totalIngresos()));
    console.log(formatoMoneda(totalEgresos()));
}
//metodos
const totalIngresos = () => {
    let totalIngreso = 0;
    for (let ingreso of ingresos) {
        totalIngreso = totalIngreso + ingreso.valor;
    }
    return totalIngreso;
}
const totalEgresos = () => {
    let totalEgreso = 0;
    for (let egreso of egresos) {
        totalEgreso = totalEgreso + egreso.valor;
    }
    return totalEgreso;
}

const formatoMoneda = valor =>
    valor.toLocaleString('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 2
    }
    );
const formatoPorcentaje = (valor) =>
    valor.toLocaleString('es-MX', {
        style: 'percent', minimumFractionDigits: 2
    });

/*const formatoPorcentaje = valor =>
  valor.toLocaleString('es-MX', {
    style: 'percent',
    minimumFractionDigits: 2
  });*/

const cargarApp = () => 
{
    cargarCabecero();
    cargarIngresos();
    cargarEgresos();
}  
const cargarIngresos= () => {
    let ingresosHTML = "";
    for (let ingreso of ingresos) {
        ingresosHTML+=crearIngresoHTML(ingreso);//concatenar
    }
    /*console.log(ingresosHTML);
    console.log(ingresos);*/
    document.getElementById("lista_ingresos").innerHTML = ingresosHTML;

}

const cargarEgresos= () => {
    let egresosHTML = "";
    for (let egreso of egresos) {
        egresosHTML+=crearEgresoHTML(egreso);//concatenar
    }
    document.getElementById("lista_egresos").innerHTML = egresosHTML;
}
const crearEgresoHTML=(egreso) => {
    let egresoHTML = `
                <div class="elemento limpiarEstilos">
                    <div class="elemento_descripcion">${egreso.descripcion}</div>
                    <div class="derecha limpiarEstilos">
                        <div class="elemento_valor">${formatoMoneda(egreso.valor)}</div>
                        <div class="elemento_porcentaje">21%</div>
                        <div class="elemento_eliminar">
                            <button class="elemento_eliminar--btn">
                                <ion-icon name="close-circle-outline"
                                    onclick="eliminarEgreso(${egreso.id})"
                                ></ion-icon>
                            </button>
                        </div>
                    </div>
                </div>`;
    return egresoHTML;
}

const crearIngresoHTML=(ingreso) => {
    let ingresoHTML = `
                <div class="elemento limpiarEstilos">
                    <div class="elemento_descripcion">${ingreso.descripcion}</div>
                    <div class="derecha limpiarEstilos">
                        <div class="elemento_valor">${formatoMoneda(ingreso.valor)}</div>
                        <div class="elemento_eliminar">
                            <button class="elemento_eliminar--btn">
                                <ion-icon name="close-circle-outline"
                                    onclick="eliminarIngreso(${ingreso.id})"
                                ></ion-icon>
                            </button>
                        </div>
                    </div>
                </div>`;
    return ingresoHTML;
}

const eliminarEgreso = (id) =>
{
    let indiceEliminar=egresos.findIndex(egreso => egreso.id === id);
    egresos.splice(indiceEliminar,1);
    cargarCabecero();
    cargarEgresos();
}
const eliminarIngreso = (id) =>
{
    let indiceEliminar=ingresos.findIndex(ingreso => ingreso.id === id);
    ingresos.splice(indiceEliminar,1);
    cargarCabecero();
    cargarIngresos();
}

const agregarDato = () =>
{
    const forma=document.getElementById("forma");
    const tipo=forma["tipo"].value;
    const descripcion=forma["descripcion"].value;
    const valor=forma["valor"].value;

    if(descripcion!="" && /^[a-zA-Z0-9\s]+$/.test(descripcion) && descripcion.length>2 && valor!=="" && !isNaN(valor))
    {       
            console.log(tipo, descripcion,valor);
            if(tipo==="ingreso")
            {
                ingresos.push(new Ingreso(descripcion,Number(valor)));
                cargarCabecero();
                cargarIngresos();
            }
            else if(tipo==="egreso")
            {
                egresos.push(new Egreso(descripcion,Number(valor)));
                cargarCabecero();
                cargarEgresos();
            }
            document.getElementById("forma").reset();
    }
    else
    {
        console.error("No puede haber campos vacios o ser inválidos");
    }
}