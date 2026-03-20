function analizarEficienciaOptimizado(datos) {
    if (datos.length === 0) {
        console.log("Error: No hay datos válidos");
        return null;
    }

    let variable = 5;
    const resultados = [];

    for (let i = 0; i < datos.length; i++) {
        const procesado = datos[i] * 2;      // reemplaza aplicarProceso para este caso
        const valor = procesado + 10;        // reemplaza transformar para este caso
        resultados.push(procesado);
        variable += 1;

        if (valor >= variable + 5) {
            console.log("Advertencia");
        } else {
            ejecutarAccionOptimizada(valor); // idealmente O(1)
        }
    }

    return resultados;
}

function ejecutarAccionOptimizada(valor) {
    return valor;
}