# Valoración ácido-base — Simulación Interactiva

Práctica de laboratorio simulada para **Física y Química de 4.º de ESO y Química de Bachillerato**: el alumno enjuaga
y llena una bureta de 25 mL con NaOH 0,1000 mol/L, mide 10,00 mL de ácido con una pipeta aforada y lo valora con
fenolftaleína hasta el rosa pálido. En Bachillerato sigue además la valoración de un vinagre con un pH-metro, dibuja
la curva de pH y calcula la acidez del vinagre.

Forma parte de la gama **Prácticas de laboratorio** de [simulaciencia.es](https://simulaciencia.es). Está en español,
inglés (`?lang=en`), catalán (`?lang=ca`), euskera (`?lang=eu`) y gallego (`?lang=gl`): los textos están en
`js/i18n-{en,ca,eu,gl}.js`, con el texto español como clave (el motor `i18n.js` está en el almacén común).

## Lo que deja ver y en la pizarra no se ve

- La **vista ampliada ×10 del menisco**, con el ojo a su altura: el número está grabado en el vidrio y se lee el fondo
  de la media luna, no el borde.
- La **llave y la punta ×4**: la burbuja de aire bajo la llave, la gota que cuelga y la media gota.
- El **matraz ×3**: la estela rosa que aparece donde cae el NaOH y se borra al agitar; cerca del final tarda cada vez
  más en irse.
- En Bachillerato, la **curva de pH** que el alumno va construyendo punto a punto y el pH al que cambia la
  fenolftaleína dentro del salto.

## Qué ideas erróneas trabaja

- **«La bureta se lee como una probeta»:** el 0 está arriba; quien resta de 25 recibe el aviso del técnico.
- **«El agua del matraz cambia el resultado»:** pregunta tras medir, contra sus datos.
- **«Si se pone rosa, me he pasado»:** la fenolftaleína cambia a pH 8,2, dentro del salto.
- **«En la equivalencia el pH es 7»:** con vinagre la curva lo desmiente (pH ≈ 8,5) y se compara con la de un ácido
  fuerte.
- **«Una medida basta»:** hay que repetir hasta dos volúmenes que difieran menos de 0,10 mL.
- **Errores de técnica:** no enjuagar, la burbuja bajo la llave, el embudo olvidado, la gota en la pared.

## Niveles

- **Guiada:** ocho pasos y un cuaderno en pantalla; un técnico revisa cada valor.
  - ESO, problema A: HCl 0,1075 mol/L (equivalencia a 10,75 mL).
  - Bachillerato, problema B: vinagre diluido 1:10 por el técnico (0,1023 mol/L, 6,14 g/100 mL) con pH-metro.
  - Bachillerato, problema C: H₂SO₄ 0,0516 mol/L (diprótico).
- **Libre (con guion en papel):** la práctica no comprueba nada. 30 frascos numerados, uno por alumno; la clave está en
  `js/quimica.js` (`PROBLEMAS_LIBRE`).

## Química

pH por balance de cargas (resuelto por bisección): HCl, ácido acético (*K*a = 1,75 · 10⁻⁵) y H₂SO₄ (*K*a2 = 1,2 · 10⁻²).
El color de la fenolftaleína sigue la fracción de la forma básica (p*K* 9,3). El NaOH sale por la punta en gotas de
0,05 mL o en chorro, y se mezcla con la disolución más o menos deprisa según se agite.

## Enlace para clase

Parámetros: `nivel=guiada|libre`, `curso=eso|bach`, `problema=A|B|C|1…30`, `fijo=1` (no deja cambiar el problema),
`tema=claro|oscuro|contraste`.

## Licencia

Código bajo la licencia de `LICENSE`; contenidos según `LICENSE-CONTENT.md`.

## Piezas comunes (almacén)

Estas piezas no tienen copia en este repo: se cargan del almacén común [simulacion-comun](https://github.com/jrgrijota/simulacion-comun), así un arreglo se hace una sola vez para todas las prácticas.

- `laboratorio/laboratorio.css`: hoja común de las prácticas. Después va `css/practica.css` (los añadidos de esta práctica) y, la última, `laboratorio/laboratorio-horizontal.css` (móvil girado).
- `laboratorio/kit.js`: material común dibujado en SVG (degradados, lupa, manómetros, jeringa, llaves, placa, termómetro, gráfica…), cuando la práctica lo usa.
- `laboratorio/material/*.js`: piezas de la biblioteca de material de laboratorio, cuando la práctica las usa.
- `i18n.js` (motor de idiomas) y `estadisticas.js`.

Todas en `https://simulaciencia.es/simulacion-comun/v1/`.
