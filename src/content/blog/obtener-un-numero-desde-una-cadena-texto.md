---
title: "Obtener un número desde una cadena de texto"
date: 2010-07-30
updated: 2010-07-30
tags: ["String", "números", "Java"]
author: "Álvaro Lázaro"
nid: 64
slug: "obtener-un-numero-desde-una-cadena-texto"
commentCount: 3
---

<p>
	En esta corta y sencilla entrada vamos a tratar un problema de los más comunes que se pueden presentar al programar en Java: &iquest;cómo puedo transformar un texto en un tipo <em>int</em> o <em>long</em>?</p>
<p>
	Pues es tan fácil como esto:</p>
```java
int i = 0;
long l = 0;

String s = "100000";

try {

    // Convertimos s en un entero
    i = Integer.parseInt(s);

    // Convertimos s en un long
    l = Long.parseLong(s);

} catch(NumberFormatException nfe) {

    System.err.println("La cadena " + s + " no es un número válido");
    nfe.printStackTrace();

}
```