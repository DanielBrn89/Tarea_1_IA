# Tarea optimizacion de los ejercicios
## Ejercicio 1 
#### Estrategias de optimización

- **Fusionar pasos en un solo recorrido**: procesar, transformar y evaluar en la misma pasada.
- **Evitar estructura intermedia innecesaria** si no se necesita completa antes del análisis.
- **Convertir `ejecutarAccion` a O(1)** o ejecutarla en lote si la lógica lo permite.
- **Reducir operaciones repetidas** como cálculos derivados simples dentro del ciclo.

---


### Complejidad después de optimizar

- Un solo recorrido de la lista: **O(n)**.
- `ejecutarAccionOptimizada(valor)` asumida como **O(1)**.

### Resultado
La complejidad total pasa a **O(n)**.

---

### Comparación antes vs después

| Versión | Complejidad temporal |
|---|---:|
| Original | O(n²) |
| Optimizada | O(n) |

### Mejora lograda

- Se eliminaron iteraciones innecesarias.
- Se minimizaron cálculos repetidos.
- Se redujo el costo de la acción dentro del ciclo.
- Se mejoró el uso de memoria al evitar trabajo redundante.

## Ejercicio 2
# Optimización propuesta para el Ejercicio 2

### Problemas detectados

1. La recursión recalcula muchas veces los mismos valores.
2. La matriz se llena repetidamente dentro del ciclo externo.
3. La matriz no afecta el valor retornado final, por lo que ese costo es evitable.
4. `buscarMaximo` puede integrarse al recorrido principal.

### Estrategias aplicadas

- Reemplazar recursión exponencial por **memoization**.
- Eliminar el llenado repetido de la matriz si no aporta al resultado final.
- Hacer un solo recorrido para procesar y calcular el máximo.
- Reducir el uso de memoria intermedia cuando no sea imprescindible.

---

### Complejidad después de optimizar

#### Tiempo
- recorrido principal → **O(n)**
- recursión con memoization → **O(n)**

Resultado total:

```text
O(n)
```

#### Espacio
- memoization → **O(n)**

---

### Comparación antes vs después

| Versión | Complejidad temporal |
|---|---:|
| Original | O(2ⁿ) |
| Optimizada | O(n) |

### Mejora lograda

- Se eliminó el principal cuello de botella: la recursión exponencial.
- Se evitó llenar una matriz que no impacta el resultado devuelto.
- Se redujo el número de recorridos y cálculos repetidos.
- El algoritmo pasó de ser inviable para tamaños medianos a ser escalable.
 


 ### Resultados medidos

#### Ejercicio 1

| Tamaño de entrada | Original (ms) | Optimizado (ms) |
|---:|---:|---:|
| 1000 | 9.721 | 0.089 |
| 5000 | 225.442 | 0.284 |
| 10000 | 898.738 | 0.151 |

#### Ejercicio 2

| Tamaño de entrada | Original (ms) | Optimizado (ms) |
|---:|---:|---:|
| 10 | 0.336 | 0.035 |
| 20 | 0.577 | 0.005 |
| 30 | 7.662 | 0.006 |
| 35 | 75.533 | 0.006 |

### Interpretación

- En el **Ejercicio 1**, la diferencia crece al aumentar `n`, lo que coincide con el paso de **O(n²)** a **O(n)**.
- En el **Ejercicio 2**, la versión original se degrada con rapidez por la recursión exponencial. La optimizada mantiene tiempos casi estables en estos tamaños porque la recursión pasa a lineal.

---

## Conclusiones generales

1. **La notación Big-O permite identificar cuellos de botella** antes de que el sistema falle en producción.
2. En el **Ejercicio 1**, el problema principal es ejecutar una operación costosa dentro de un ciclo lineal.
3. En el **Ejercicio 2**, el mayor problema es la recursión exponencial, seguida por trabajo repetido sobre la matriz.
4. **Memoization, recorridos únicos y eliminación de trabajo redundante** son estrategias clave para optimizar.
5. Desde una perspectiva de arquitectura de software, estas mejoras no solo reducen tiempo de ejecución: también hacen el código más predecible, escalable y mantenible.

---

## Recomendaciones de ingeniería

- Evitar llamadas costosas dentro de ciclos grandes.
- No recalcular resultados que pueden almacenarse.
- No construir estructuras si no participan en la salida.
- Medir rendimiento con entradas crecientes para validar la mejora.
- Separar claramente la lógica funcional de la lógica de observabilidad (`console.log`, métricas, trazas).
