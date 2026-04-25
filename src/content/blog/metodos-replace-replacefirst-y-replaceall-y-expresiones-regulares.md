---
title: "Métodos replace, replaceFirst y replaceAll y expresiones regulares"
date: 2009-06-02
updated: 2010-07-04
tags: ["String", "métodos", "Java", "expresiones regulares"]
author: "Álvaro Lázaro"
nid: 36
slug: "metodos-replace-replacefirst-y-replaceall-y-expresiones-regulares"
commentCount: 1
---

<p>Continuando con la entrada anterior de <a target="_blank" href="/manejo-cadenas-java-metodos-split-indexof-substring-y-trim">manejo de cadenas</a>, voy a analizar los métodos siguientes:</p>
<ul>
    <li><a href="/metodos-replace-replacefirst-y-replaceall-y-expresiones-regulares#replace"><em>replace</em>(<strong>CharSequence</strong>, <strong>CharSequence</strong>)</a></li>
    <li><a href="/metodos-replace-replacefirst-y-replaceall-y-expresiones-regulares#replaceFirst"><em>replaceFirst</em>(<strong>String</strong>, <strong>String</strong>)</a></li>
    <li><a href="/metodos-replace-replacefirst-y-replaceall-y-expresiones-regulares#replaceAll"><em>replaceAll</em>(<strong>String</strong>, <strong>String</strong>)</a></li>
</ul>
<p>Antes de nada, cabe explicar que un <strong>CharSequence</strong> es una interfaz que encapsula una secuencia de caracteres de sólo lectura y acceso uniforme. La clase <strong>String</strong> implementa dicha interfaz, al igual que las clases <strong>CharBuffer</strong>, <strong>Segment</strong>, <strong>StringBuffer</strong> y <strong>StringBuilder</strong>. Para usar el método replace lo más sencillo será utilizar un <strong>String</strong> normal.</p>

<p>Los métodos <em>replaceFirst</em> y <em>replaceAll</em> trabajarán mediante <strong>expresiones regulares</strong> (en adelante ER), un elemento muy potente de la programación, pero que os podrá dar muchos dolores de cabeza en un futuro. En resumidas cuentas, <u>una expresión regular es una cadena de texto que indica una serie de patrones</u>. Estos patrones se compararán con todas las cadenas sobre las que apliquemos la ER y obtendremos una lista de las cadenas que cumplen con dicho patrón.</p>
<p>Por ejemplo, tenemos la siguiente lista de palabras:</p>
<p class="rteindent1">
gato<br />
gata<br />
gatu<br />
gatos<br />
gatas<br />
</p>
<ul><li>Si escribimos la siguiente ER "<em>gato</em>", obtendremos como resultado las palabras <em>gato</em> y <em>gatos</em>.</li>
<li>Si escribimos la ER "<em>gat[o|a]</em>" obtendremos <em>gato, gata, gatos, gatas</em>.<br />
<li>Si escribimos la ER "<em>gato$</em>" obtendremos solamente <em>gato</em>, pues el símbolo '$' representa el final de la cadena, por lo que también podría obtener cualquier palabra que terminara por <em>-gato</em>.</li>
<li>El símbolo '^' representa el inicio de la cadena.</li></ul>
<p>Como he explicado antes, las expresiones regulares pueden llegar a ser muy complejas, por lo que os recomiendo leer algunos artículos sobre el tema:</p>
<ul>
    <li><a target="_blank" href="http://es.wikipedia.org/wiki/Expresi%C3%B3n_regular">http://es.wikipedia.org/wiki/Expresi%C3%B3n_regular</a></li>
    <li><a target="_blank" href="http://www.desarrolloweb.com/manuales/expresiones-regulares.html">http://www.desarrolloweb.com/manuales/expresiones-regulares.html</a></li>
    <li><a target="_blank" href="http://www.google.es/search?q="expresiones+regulares"">http://www.google.es/search?q="expresiones+regulares"</a></li>
</ul>
<h3><a name="replace"></a>replace(CharSequence target, CharSequence replacement)</h3>
<p>Este método reemplaza la cadena <em>target</em> por la cadena <em>replacement</em>. Añadir que reemplazar "<em>aa</em>"&nbsp; por "<em>oo</em>" en la cadena "<em>holaaa</em>", devolverá "<em>holooa</em>" y no "<em>holaoo</em>". Veamos un fragmento de código:</p>
```java
// Cadena sobre la que realizaremos la sustitución
String cadena1 = "En un lugar de La Mancha";

// Cadena en la que almacenaremos el resultado
String cadena2 = null;

cadena2 = cadena1.replace("lugar", "bar");

System.out.println(cadena2);
// En un bar de La Mancha

System.out.println(cadena1);
// En un lugar de La Mancha
/* Como vemos, el ejecutar el método 
replace no afecta a la cadena original */
```
<p></p>
<h3><a name="replaceFirst"></a>replaceFirst(String regex, String replacement)</h3>
<p>Este método reemplaza sólo la primera cadena que coincida con la expresión regular <em>regex</em> por la cadena <em>replacement</em>. Ejemplo:</p>
```java
// Cadena sobre la que realizaremos la sustitución
String cadena1 = "En un lugar de La Mancha";

// Cadena en la que almacenaremos el resultado
String cadena2 = null;

cadena2 = cadena1.replaceFirst("a", "e");

System.out.println(cadena2);
// En un luger de La Mancha

cadena2 = cadena1.replaceFirst("[a|u]", "e");

System.out.println(cadena2);
// En en lugar de La Mancha

System.out.println(cadena1);
// En un lugar de La Mancha
/* Como vemos, el ejecutar el método
replaceFirst no afecta a la cadena original */
```
<p></p>
<h3><a name="replaceAll"></a>replaceAll(String regex, String replacement)</h3>
<p>Este método es similar a <em>replaceFirst</em>, pero reemplaza todas las cadenas que coinciden con la expresión regular dada <em>regex&nbsp;</em>por la cadena <em>replacement</em>. Ejemplo:</p>
```java
// Cadena sobre la que realizaremos la sustitución
String cadena1 = "En un lugar de La Mancha";

// Cadena en la que almacenaremos el resultado
String cadena2 = null;

cadena2 = cadena1.replaceAll("a", "e");

System.out.println(cadena2);
// En un luger de Le Menche

cadena2 = cadena1.replaceAll("[a|u]", "e");
System.out.println(cadena2);
// En en leger de Le Menche

System.out.println(cadena1);
// En un lugar de La Mancha
/* Como vemos, el ejecutar el método
replaceAll no afecta a la cadena original */
```
<p></p>