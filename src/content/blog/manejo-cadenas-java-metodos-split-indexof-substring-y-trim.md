---
title: "Manejo de cadenas en Java. Métodos split, indexOf, substring y trim"
date: 2013-01-07
updated: 2013-05-19
tags: ["String", "métodos", "Java", "cadenas"]
author: "Álvaro Lázaro"
nid: 32
slug: "manejo-cadenas-java-metodos-split-indexof-substring-y-trim"
commentCount: 64
---

<p>Muchas veces nos es necesario tratar cadenas de texto, pero la mayoría de esas veces no utilizamos la cadena entera, sino que necesitamos extraer subcadenas que contienen datos relevantes.<br />
<br />
Java tiene varios métodos para el manejo de cadenas. Los que vamos a tratar son los siguientes:</p>
<ul>
    <li>String[] &nbsp;&nbsp;&nbsp; split(String regex)</li>
    <li>int &nbsp;&nbsp;&nbsp; indexOf(int ch)</li>
    <li>int &nbsp;&nbsp;&nbsp; indexOf(int ch, int fromIndex)</li>
    <li>String &nbsp;&nbsp;&nbsp; substring(int beginIndex)</li>
    <li>String &nbsp;&nbsp;&nbsp; substring(int beginIndex, int endIndex)</li>
    <li>String &nbsp;&nbsp;&nbsp; trim()</li>
</ul>

<p>El método split devuelve un array de String. Es muy útil cuando tenemos un conjunto de elementos separados por comas. Por ejemplo:</p>
```java
String colores = "rojo,amarillo,verde,azul,morado,marrón";
String[] arrayColores = colores.split(",");

// En este momento tenemos un array en el que cada elemento es un color.
for (int i = 0; i < arrayColores.length; i++) {
	System.out.println(arrayColores[i]);
}
```
<p>La salida será:<br />
&nbsp;&nbsp;&nbsp; rojo<br />
&nbsp;&nbsp;&nbsp; amarillo<br />
&nbsp;&nbsp;&nbsp; verde<br />
&nbsp;&nbsp;&nbsp; azul<br />
&nbsp;&nbsp;&nbsp; morado<br />
&nbsp;&nbsp;&nbsp; marrón<br />
</p>
<p>
El método indexOf devuelve la primera aparición de una cadena dentro de un String. Si le pasamos dos parámetros el primero será la cadena a buscar y el segundo la posición en la que empezará a buscar.<br />
El método substring devolverá una subcadena del String, desde la posición de inicio hasta la posición de fin. Si sólo se especifica un parámetro la subcadena contendrá desde la posición de inicio hasta el final de la cadena. Se ve más claro en el siguiente ejemplo:<br />
</p>
```java
String colores = "rojo,amarillo,verde,azul,morado,marrón";
	
int inicio = colores.indexOf(",");
int fin = colores.indexOf(",", inicio + 1);

System.out.println(colores.substring(inicio + 1, fin));
System.out.println(colores.substring(inicio + 1));
```
La salida será:<br />
&nbsp;&nbsp;&nbsp; amarillo<br />
&nbsp;&nbsp;&nbsp; amarillo,verde,azul,morado,marrón<br />
<br />
Por último, el método trim devuelve una copia de la cadena, pero sin los espacios al inicio o al fin. Es bastante útil en el uso de formularios y en otras muchas ocasiones. Os dejo la prueba para vosotros.<br />
<br />
Espero que os haya sido de ayuda.</p>
<p><b>Por favor, para consultas sobre estos métodos, abrir un tema en los <a href="/forum">foros de Java-Spain</b></a>