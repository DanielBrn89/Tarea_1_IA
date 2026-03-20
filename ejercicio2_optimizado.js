function analizarComplejidadOptimizado(datos) {
    if (datos.length === 0) {
        console.log("Error: No hay datos válidos");
        return null;
    }

    let variable = 0;
    let maximo = -Infinity;

    for (let i = 0; i < datos.length; i++) {
        const procesado = datos[i] * 2;
        const valor = procesado + 10;

        if (procesado > maximo) {
            maximo = procesado;
        }

        variable += 1;

        if (valor > variable) {
            console.log("Advertencia");
        } else {
            ejecutarAccionOptimizada(valor); // idealmente O(1)
        }
    }

    const variableAuxiliar = calcularRecursionMemo(datos.length, new Map());
    return maximo;
}

function calcularRecursionMemo(n, memo) {
    if (n <= 1) return 1;
    if (memo.has(n)) return memo.get(n);

    const resultado =
        calcularRecursionMemo(n - 1, memo) +
        calcularRecursionMemo(n - 2, memo);

    memo.set(n, resultado);
    return resultado;
}

function ejecutarAccionOptimizada(valor) {
    return valor;
}