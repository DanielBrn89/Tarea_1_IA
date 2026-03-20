# Análisis y Optimización de Algoritmos y Complejidad Computacional

## Ejercicio 1: Análisis de Complejidad con Listas y Condiciones

### 1. Complejidad temporal del peor caso

#### Desglose

- `aplicarProceso(datos)` usa `map`, por lo tanto cuesta **O(n)**.
- El `for` recorre todos los elementos, así que aporta **O(n)** iteraciones.
- Dentro del ciclo:
  - `transformar(elemento)` es **O(1)**.
  - la condición es **O(1)**.
  - `ejecutarAccion(valor)` fue anotada en el documento como **O(n)**.

#### Peor caso
El peor caso ocurre cuando en **cada iteración** entra al `else` y se ejecuta `ejecutarAccion(valor)`.

Entonces el costo total es:

```text
O(n) + n * O(n) = O(n²)
```

### Respuesta
La complejidad temporal del código en el peor caso es **O(n²)**.


### 2. ¿Qué pasa si `ejecutarAccion()` tiene complejidad O(n²)?

Si `ejecutarAccion(valor)` cuesta **O(n²)** y se ejecuta dentro de un ciclo que recorre `n` elementos, entonces:

```text
O(n) + n * O(n²) = O(n³)
```

### Respuesta
El rendimiento empeora de forma importante. El algoritmo pasaría de **O(n²)** a **O(n³)**, lo cual crece mucho más rápido y afecta bastante cuando el tamaño de entrada aumenta.

---

### 3. ¿Es posible optimizarlo?

Sí. Hay varias mejoras razonables.

#### Problemas detectados

1. Se crea una lista intermedia con `map`, lo que implica un recorrido extra.
2. Se procesan los datos y luego se vuelven a recorrer.
3. Si `ejecutarAccion` es costosa, llamarla dentro del ciclo puede dominar todo el tiempo total.
4. Hay trabajo duplicado que puede integrarse en una sola pasada.



---

## Ejercicio 2: Algoritmo con Recursión y Matriz



### 1. Complejidad temporal en el peor caso

#### Desglose

- `aplicarProceso(datos)` → **O(n)**
- creación de `matriz n x n` → **O(n²)**
- ciclo externo sobre `listaResultados` → **O(n)**
- en el peor caso entra al `else` en cada iteración:
  - llenar la matriz completa → **O(n²)**
  - `ejecutarAccion(valor)` → **O(n)**
- `buscarMaximo(listaResultados)` → **O(n)**
- `calcularRecursion(n)` → **O(2ⁿ)**

#### Costo combinado
La parte iterativa del `for` en peor caso cuesta:

```text
n * (O(n²) + O(n)) = O(n³)
```

Sumando todo:

```text
O(n) + O(n²) + O(n³) + O(n) + O(2ⁿ)
```

La complejidad dominante es:

```text
O(2ⁿ)
```

### Respuesta
La complejidad temporal del algoritmo en el peor caso es **O(2ⁿ)**, porque el crecimiento exponencial de la recursión domina a las demás partes del código.

---

### 2. ¿Por qué la recursión es O(2ⁿ)?

La función es:

```javascript
function calcularRecursion(n) {
    if (n <= 1) return 1;
    return calcularRecursion(n - 1) + calcularRecursion(n - 2);
}
```

Cada llamada genera **dos llamadas nuevas**:

- una para `n - 1`
- otra para `n - 2`

Eso forma un árbol de recursión donde muchos subproblemas se repiten.

#### Ejemplo
Para calcular `f(5)` también se calcula `f(4)` y `f(3)`. Pero dentro de `f(4)` se vuelve a calcular `f(3)` otra vez. Ese trabajo repetido hace crecer el número de llamadas de forma exponencial.

### Respuesta
La recursión tiene complejidad **O(2ⁿ)** porque cada nivel genera dos ramas y repite subproblemas ya resueltos.

---

### 3. ¿Qué pasa si se optimiza con memoization?

Con **memoization** se guardan los resultados ya calculados. Así, si vuelve a pedirse `f(3)`, no se recalcula: se toma desde memoria.

#### Nueva complejidad
- Cada subproblema `f(0)`, `f(1)`, ..., `f(n)` se resuelve una sola vez.
- Por lo tanto, la complejidad baja de **O(2ⁿ)** a **O(n)**.

### Respuesta
Con memoization, la complejidad de la recursión cambia a **O(n)** en tiempo y **O(n)** en espacio.

---

### 4. ¿Qué pasa si `ejecutarAccion()` es O(n²)?

En el bloque `else`, por cada iteración del ciclo externo se tendría:

- llenado de matriz → **O(n²)**
- `ejecutarAccion(valor)` → **O(n²)**

Eso daría:

```text
n * (O(n²) + O(n²)) = O(n³)
```

Sin embargo, si la recursión sigue sin optimizar, el algoritmo completo todavía queda dominado por **O(2ⁿ)**.

### Respuesta
La parte iterativa seguiría costando **O(n³)**, pero mientras la recursión permanezca exponencial, el costo global seguirá siendo **O(2ⁿ)**.