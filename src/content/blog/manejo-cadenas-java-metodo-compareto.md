---
title: "Manejo de cadenas en Java - Metodo compareTo"
date: 2010-06-10
updated: 2011-06-05
tags: ["String", "métodos", "Java", "cadenas"]
author: "Álvaro Lázaro"
nid: 62
slug: "manejo-cadenas-java-metodo-compareto"
commentCount: 1
---

<p>
	Continuando con las anteriores entregas de <a href="/manejo-cadenas-java-metodos-split-indexof-substring-y-trim" title="Manejo de cadenas en Java">Manejo de cadenas en Java</a>, hoy vamos a comentar un método que es muy útil para ordenar listados de palabras.</p>

<p>
	Como su nombre indica, el método <em>compareTo(String str) </em>realiza una comparación entre un String (en este caso) y otro objeto de tipo String.</p>
<p>
	Lo que realmente hace este método, es observar una cadena con respecto a otra y devolverá un número entero <em>int</em>. Este número determinará cuál de las dos cadenas va antes o después. El entero valdrá menos que 0 si la cadena argumento es lexicográficamente mayor que la cadena a comparar, 0 si son iguales y será mayor que 0 si es menor. Por ejemplo:</p>

<p>
<blockcode lang="java">
public class StringTest {
    public static void main(String[] args) {
        String s = "a";
        String s2 = "b";

        System.out.println(s.compareTo(s2)); // -1
        System.out.println(s2.compareTo(s)); // 1
        
        s2 = "aa";

        System.out.println(s.compareTo(s2)); // -1
        System.out.println(s2.compareTo(s)); // 1

        s2 = "c";

        System.out.println(s.compareTo(s2)); // -2
        System.out.println(s2.compareTo(s)); // 2
    }
}
</blockcode>
</p>