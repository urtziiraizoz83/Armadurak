# Armadurak · Armaduras

Armaduren ezagutza-jokoa (sol giltza) · Juego de reconocimiento de armaduras en clave de sol.

## Cómo se juega

1. Se escriben los nombres de los jugadores (de 1 a 8) y se eligen la duración del juego, el tiempo de respuesta, el número máximo de alteraciones y el tipo de rebote.
2. En cada turno aparecen una armadura y un modo (MAIOR / MINOR · MAYOR / MENOR). El jugador dice la tonalidad en voz alta.
3. El profesor o la profesora corrige con el teclado:
   - **O** → *Ongi* (correcto)
   - **G** → *Gaizki* (incorrecto)
   - **Intro** o **Espacio** → continuar

   También se pueden usar los botones de la pantalla.
4. Puntos: 10 × (alteraciones + 1), de 10 a 80. Mientras corre el tiempo de respuesta, los puntos posibles bajan hasta el 25 %. En un rebote se consigue la mitad.
5. Si la respuesta es incorrecta o se acaba el tiempo, hay rebote (al siguiente jugador, a todos por turnos o sin rebote).
6. Cuando se acaba el tiempo de juego, se termina la ronda en curso, de modo que todos tienen los mismos turnos, y aparecen los resultados.
7. En cada ronda todos los jugadores reciben una armadura con el mismo número de alteraciones, y a nadie se le repite una tonalidad, mientras queden tonalidades por ver.

El reloj de juego solo corre mientras hay una pregunta en pantalla. Se para en las pausas y mientras se muestran los resultados de cada respuesta.

## Publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `armadurak`).
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio: `index.html`, `.nojekyll`, `css/`, `js/`, `img/` y `fonts/`.
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` → **Save**.
4. En uno o dos minutos la página estará en `https://TU-USUARIO.github.io/armadurak/`.

## Archivos

- `img/armaduras/*.webp`: las 15 armaduras en clave de sol (`0`, `s1`…`s7` sostenidos, `b1`…`b7` bemoles).
- `img/ezkutua.svg`, `img/ezpata.svg`, `img/favicon.svg`: escudo, espada e icono.
- `fonts/`: tipografías incluidas en el repositorio (UnifrakturMaguntia, MedievalSharp, Cinzel, IM Fell English y un subconjunto de Bravura para ♯ y ♭), todas con licencia SIL Open Font License.
