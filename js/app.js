const egresos = [
    new Egreso('Renta', 4000),
    new Egreso('Ropa', 800)
];
const ingresos = [
    new Ingreso('Salario', 20000),
    new Ingreso('Venta auto', 50000)
];

/*let ingresos = [9000, 400];
let egresos = [900, 400];*/


const cargarCabecero = () => {
    let presupuesto = totalIngresos() - totalEgresos();
    let porcentajeEgreso = totalEgresos() / totalIngresos();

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

cargarCabecero();