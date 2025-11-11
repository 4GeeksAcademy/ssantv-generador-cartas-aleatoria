# Generador de cartas aleatorias y Blackjack Simple

Este proyecto es un pequeño juego de cartas hecho en JavaScript con dos modos de uso: generar cartas individuales o jugar al Blackjack.

---

## Detalles importante

- Todo el contenido y la interacción se crean mediante JavaScript.
- No hay ningún código HTML predefinido para las cartas ni botones, solo se incluye el `<head>` con Bootstrap para estilos y clases.
- Esto significa que toda la estructura de la página (contenedor de cartas, botones, área de puntos) se genera dinámicamente cuando se carga el script.

---


## Funcionalidades principales

### 1. Generar cartas
- Al cargar la página se genera una carta inicial.
- Botón "GENERAR DE NUEVO": reemplaza la carta actual por otra aleatoria.
- Botón "GENERAR MÁS CARTAS": añade cartas adicionales al contenedor sin borrar las anteriores.
- Este modo es independiente del Blackjack: solo sirve para jugar con cartas sueltas.

### 2. Jugar al Blackjack
- Botón "JUGAR AL BLACKJACK":
  - Reinicia la partida (borra cartas anteriores).
  - Genera una carta inicial.
  - Calcula y muestra los puntos del jugador.
  - Activa el modo "jugando".
- Cuando estás jugando al Blackjack:
  - Botón "GENERAR MÁS CARTAS" actualiza automáticamente tus puntos.
  - Aparece el botón "PLANTARSE" para finalizar la mano.
  - Al pulsar "PLANTARSE", el juego calcula tu puntuación final, genera la puntuación de la casa y muestra si has ganado o perdido.

### 3. Cambio de aspecto
- Botón "CAMBIO DE TAPETE":
  - Cambia el color de fondo de la página.
  - Realiza un ciclo entre varios colores predefinidos de Bootstrap

---

## Cómo usar el proyecto

1. Abrir el archivo `index.html` en un navegador.
2. Usar los botones según quieras:
   - GENERAR DE NUEVO: para reemplazar la carta actual.
   - GENERAR MÁS CARTAS: para añadir más cartas.  
     - Si estás jugando al Blackjack, los puntos se actualizarán automáticamente.
   - JUGAR AL BLACKJACK: para empezar una partida de Blackjack y activar el modo de plantarse.
   - PLANTARSE: solo aparece cuando estás jugando al Blackjack; calcula el resultado final.
   - CAMBIO DE TAPETE: cambia el fondo de la página.
3. Para reiniciar la partida de Blackjack, pulsa nuevamente *"JUGAR AL BLACKJACK".

---

## Notas

- Los Ases valen siempre 1 punto por simplicidad.
- La puntuación de la casa es aleatoria entre 17 y 21.
- El botón PLANTARSE no se multiplica aunque reinicies la partida; solo aparece una vez.
- El código distingue si estás jugando o no, para que el flujo de puntos y el botón de plantarse se active solo en modo Blackjack.

---

## Mejoras

- Que los Ases valgan 11 o 1 dependiendo de la puntuación.
- Deshabilitar el botón de sacar más cartas cuando te plantas o te pasas de 21
- Que se generen cartas aleatorias también para la casa.
- Que no se puedan generar cartas duplicadas, existiendo solo una de cada valor por cada palo.


---