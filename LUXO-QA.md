# Luxo Theme 1.1.1

Revisión del 16 de diciembre de 2026 · Rama `codex/luxo-storefront`

[Abrir vista previa](https://www.luxoboutique.com/?preview_theme_id=189440295153&pb=0) · [Abrir en el editor de Shopify](https://luxoboutique7.myshopify.com/admin/themes/189440295153/editor)

La copia **Luxo 1.1.0 QA 16-dic** es un borrador independiente. Conserva su nombre inicial en Shopify. El código y el ZIP corresponden a la versión 1.1.1. El tema publicado y el borrador conectado con la rama principal siguen intactos. El archivo ZIP contiene el tema. No contiene productos, políticas, tarifas, traducciones de catálogo ni apps.

## Correcciones de la versión 1.1.1

Shopify Theme Check finalizó con **0 errores y 0 advertencias**. Las cinco secciones conservan los 326 controles y sus valores predeterminados. Se trasladaron 136 a nueve bloques configurables. La plantilla de la 031 conserva los valores guardados en el nuevo bloque de diseño.

| Sección | Ajustes directos antes | Ahora | Bloques nuevos |
|---|---:|---:|---|
| Lux Grain Banner | 70 | 37 | Tipografía y acción |
| 4 de julio | 59 | 39 | Portada y cierre |
| Editorial dual | 56 | 38 | Estadísticas y cierre |
| Postoperatorio | 52 | 40 | Diseño |
| Shapewear | 89 | 36 | Introducción y editorial |

[Ver los combos del borrador](https://www.luxoboutique.com/collections?preview_theme_id=189440295153&pb=0#luxo-combos). Elegí dos combinaciones de prueba con productos existentes. En el editor se pueden cambiar en Lista de colecciones → Combos. Los otros cuatro bloques sin productos quedaron desactivados. No se crearon descuentos ni se modificó la colección Bundles. Cuando está vacía, ofrece un enlace a los combos.

## Ajustes para la tienda

| Función | Configuración |
|---|---|
| Guía de tallas | En Productos, crea el metacampo `custom.size_chart` de tipo JSON. Cada modelo usa su propia tabla en centímetros. El nombre de talla debe coincidir con una opción del producto. |
| Comparador | Usa `custom.compression` de tipo texto de una línea para indicar la compresión. Si se omite, reconoce las colecciones de máxima o mediana compresión. Los favoritos y las visitas se limitan a 12 productos por lista en el dispositivo. |
| Productos complementarios | El metacampo `custom.complementary_collection` es una referencia de colección del primer producto del carrito. En su ausencia se usa la colección configurada, actualmente `top-picks`. |
| Envío gratis | En Configuración del tema → Luxo, deja el umbral en 0 salvo que exista una tarifa general en USD para EE. UU. La barra informa del progreso. La tarifa y sus excepciones dependen de Shopify. |
| Campañas | En el editor de inicio, activa Diseño de campaña y Usar textos propios. Reemplaza las dos imágenes y los enlaces. En la galería elige texto personalizado y ajusta el título. Los colores están en Configuración del tema → Luxo. |
| Contacto | La página `formulario-de-contacto` muestra el formulario aunque tenga la plantilla predeterminada. Se puede asignar la plantilla de contacto para personalizar la sección desde el editor. |

### Formato de la tabla

Ejemplo **ficticio para pruebas**, sin valor de recomendación para ningún producto Luxo.

```json
[
  { "size": "M", "waist": [70, 80], "hips": [95, 100] }
]
```

Solo se recomienda una talla cuando cintura y cadera entran en una única fila. Si hay ambigüedad, se ofrece asistencia. La disponibilidad por color se comprueba en el selector. Sin tabla se muestran el conversor, las tallas con existencias en algún color y el enlace de asesoría. Las medidas permanecen en la página.

## Verificación de la copia

El paquete `Luxo_theme-v1.1.1.zip` pasó el control de integridad. Se descargó el borrador de nuevo y se compararon los 516 archivos con el paquete. Coinciden los nombres y el contenido, ignorando diferencias de formato en JSON y saltos de línea. Shopify confirmó el estado `unpublished`.

- En pantallas de 320 a 1440 px se comprobó el ancho de la ficha y el encabezado. En móvil se probaron la búsqueda predictiva, los filtros, el zoom, los favoritos, la comparación y el botón fijo.
- En Todas las fajas se eligió la 031 negra en M desde la compra rápida. Se verificaron la variante, la actualización de cantidad y el total. Se retiraron los artículos de prueba.
- En Faja Jhoa se probó la talla agotada y luego una disponible. El carrito llegó al checkout de Shopify. No se hizo un pedido.
- En Café se eligió el plan mensual y se comprobó su precio en el carrito. El catálogo abre la ficha completa para los productos con planes y tarjetas regalo.
- La guía convirtió 76,2 cm a 30 pulgadas. Se comprobaron coincidencia y ausencia de coincidencia con medidas simuladas.
- El formulario rechazó un correo incorrecto y aceptó los campos de prueba. No se envió ningún mensaje. El seguimiento mostró el formulario de Pinpath.
- Se revisaron el título, H1, URL canónica y datos estructurados de producto en una muestra de páginas. El sitemap y robots.txt de la tienda respondieron con 200. El acceso a la cuenta redirigió al servicio de Shopify.
- Se probaron las cinco secciones en Shopify con ajustes personalizados. La plantilla temporal usada para probar las secciones inactivas se retiró del borrador.
- El carrito recibió dos variantes por combo. Faja 031 negra M y Brasier Hope negro L-36 sumaron 210,98 USD a 390 px. Jhoa y Mini Jhoa negras XL sumaron 279,30 USD a 1440 px. En ambos casos el importe coincidió con el del selector. Se probaron campos obligatorios y se vació el carrito.
- En la 031 los dos botones de asesoría y la guía llevan al formulario de contacto cuando no se especifica un enlace. Se comprobó la lista de tallas de la 031 y Jhoa y la conversión de cm a pulgadas en móvil y escritorio.
- Se corrigieron los textos de la guía, favoritos y envío gratis en los 29 idiomas secundarios. Se verificaron las 142 claves de Luxo y sus variables en los 31 archivos de idioma.

## Antes de publicar

1. Confirmar los dos conjuntos comerciales, las tablas de medidas por modelo y la tarifa elegible para envío gratis. Las imágenes de catálogo revisadas no incluyen tablas oficiales y el administrador de envíos requiere iniciar sesión. El umbral permanece en 0.
2. Revisar la solicitud bloqueada de Klarna (`skosm.klarna.com`) y el error de certificado de Afterpay (`afterpay.crucialcommerceapps.com`), también observados en el tema publicado. Comprobarlos con las apps instaladas. No se modificaron configuraciones de pagos.
3. Probar un pedido en un entorno habilitado para pagos de prueba, incluyendo envío, impuestos, descuentos, confirmación y renovación. Comprobar acceso y recuperación con una cuenta de prueba y la recepción del correo de contacto.
4. Revisar con hablantes de cada idioma los textos automáticos de los 29 idiomas secundarios antes de habilitarlos. Los textos del catálogo y del editor se gestionan aparte. La ruta pública en inglés no estaba habilitada durante la auditoría.
5. Medir la tasa de avance de ficha a carrito y de carrito a pago. El efecto de las mejoras en la conversión aún no está medido.

## Referencias de interacción

- [Shapermint, conjunto de sujetador y leggings](https://shapermint.com/products/bundle-shapermint-essentials-1-jelly-bra-1-high-waisted-shaping-leggings) inspiró la elección independiente de talla y color para cada prenda del combo.
- [SKIMS, ficha de un body de compresión](https://skims.com/products/seamless-sculpt-low-back-mid-thigh-bodysuit-sienna) influyó en la cercanía entre la guía, la talla y los datos de compresión.
- [Cuyana, Shopping Bag](https://cuyana.com/) influyó en separar la bolsa, el estado vacío y los complementos de la navegación. Se revisó la estructura pública. La comprobación móvil se hizo directamente en Luxo.

Para reproducir el control local ejecuta `shopify theme check` y `python build-theme.py`. Los originales de dos componentes sin referencias y dos respaldos están en `archive/`, fuera del paquete.
