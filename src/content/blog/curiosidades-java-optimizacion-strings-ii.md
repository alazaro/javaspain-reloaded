---
title: "Curiosidades Java: Optimización de Strings (II)"
date: 2008-10-18
updated: 2012-10-31
tags: ["String", "optimización", "Java", "curiosidades", "cadenas"]
author: "Álvaro Lázaro"
nid: 15
slug: "curiosidades-java-optimizacion-strings-ii"
commentCount: 6
---

<p>Como continuación del post anterior <a href="/curiosidades-java-optimizacion-strings-i">Curiosidades Java: Optimización de Strings (I)</a>, hoy os ofrezco una manera de optimizar de manera "brutal", si me permitís la expresión.</p>
<p>Normalmente, cuando uno empieza a programar en <a href="/category/etiquetas/java">Java</a>, solemos utilizar la clase <a target="_blank" href="http://java.sun.com/javase/6/docs/api/java/lang/String.html">String</a> para representar cadenas de caracteres. En un principio, y para aplicaciones sencillas que no manejan una gran cantidad de cadenas, es suficiente. El problema viene cuando, por ejemplo, tenemos que realizar miles de concatenaciones de cadenas. En este caso la clase String presenta un rendimiento pésimo comparado con otras dos clases que vamos a tratar a continuación.</p>

<p>&nbsp;</p>
<p><span style="font-size: larger;"><strong>Clase </strong></span><a target="_blank" href="http://java.sun.com/javase/6/docs/api/java/lang/StringBuilder.html"><span style="font-size: larger;"><strong>StringBuilder</strong></span></a></p>
<p>Esta clase es la que mayor rendimiento tiene a la hora de manejar cadenas. Pero también presenta un inconveniente: sólo se puede utilizar en una aplicación <a target="_blank" href="http://es.wikipedia.org/wiki/Hilo_de_ejecuci%C3%B3n">monohilo</a> (si no sabes lo que significa seguramente no tendrás problemas).</p>
<p><span style="font-size: larger;"><strong>Clase <a target="_blank" href="http://java.sun.com/javase/6/docs/api/java/lang/StringBuffer.html">StringBuffer</a></strong></span></p>
<p>La clase StringBuffer es exactamente igual que la clase StringBuilder, pero utiliza sincronización, lo que produce una disminución de rendimiento. Se debe usar en las aplicaciones multihilo, en vez de StringBuilder, y es mucho más rápida que la clase String.</p>
<p>Para ilustrar lo anteriormente expuesto podemos ejecutar el siguiente <a href="/archivos/file/Optimizacion.java">programa</a>:</p>
<p><code lang="java">public class Optimizacion {

	public static final long REPETICIONES = 60000;

	public static void main(String[] args) {

		String s = "";
		long tiempo = System.currentTimeMillis();
		for (int i = 0; i < REPETICIONES; i++) {
			s += "a";
		}
		tiempo = System.currentTimeMillis() - tiempo;
		System.out.println("String ha tardado: " + tiempo + " milisegundos");
		
		StringBuffer s2 = new StringBuffer();
		tiempo = System.currentTimeMillis();
		for (int i = 0; i < REPETICIONES; i++) {
			s2.append("a");
		}
		tiempo = System.currentTimeMillis() - tiempo;
		System.out.println("StringBuffer ha tardado: " + tiempo + " milisegundos");

		StringBuilder s3 = new StringBuilder();
		tiempo = System.currentTimeMillis();
		for (int i = 0; i < REPETICIONES; i++) {
			s3.append("a");
		}
		tiempo = System.currentTimeMillis() - tiempo;
		System.out.println("StringBuilder ha tardado: " + tiempo + " milisegundos");

	}
}
</code></p>