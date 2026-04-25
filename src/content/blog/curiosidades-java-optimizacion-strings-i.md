---
title: "Curiosidades Java: Optimización de Strings (I)"
date: 2008-10-17
updated: 2009-04-16
tags: ["String", "optimización", "Java", "curiosidades", "cadenas"]
author: "Álvaro Lázaro"
nid: 14
slug: "curiosidades-java-optimizacion-strings-i"
commentCount: 1
---

<p>Para quien lleve bastante tiempo con Java, sabrá lo que voy a contar a continuación, pero para los que se inician en el lenguaje esto les será muy útil. Dentro de la optimización de Strings voy a tratar dos temas distintos en sendas entradas, relacionadas con cómo la JVM maneja la memoria.</p> <p>Hoy, en primer lugar, os voy a plantear una pregunta (no, no hay premio para el que acierte, además os voy a decir la solución :P).</p> <p>La pregunta es la siguiente:</p> <p class="rteindent1">Si tenemos el siguiente fragmento de código:</p> <p class="rteindent1"><code lang="java">String a = "Hola Mundo";
String b = a;</code></p><p class="rteindent1">
&iquest;Cuántas regiones de memoria utilizará la JVM para almacenar ambas cadenas?</p>

<br><br><br><br><br><p>La solución es UNA. Se crearán dos punteros apuntando a la misma dirección de memoria. Y alguno pensará: "&iquest;Y si cambio <strong>b</strong> también se cambia <strong>a</strong>?". Pues no, la JVM en el momento en que <strong>b</strong> cambia, creará otra región de memoria en la que almacenará el valor de <strong>b</strong>. Esta operación supone una optimización del manejo de las cadenas llevada a cabo por la JVM.</p>