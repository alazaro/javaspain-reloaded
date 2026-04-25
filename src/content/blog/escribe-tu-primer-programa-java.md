---
title: "Escribe tu primer programa (en Java)"
date: 2008-08-25
updated: 2008-08-29
tags: []
author: "Álvaro Lázaro"
nid: 4
slug: "escribe-tu-primer-programa-java"
commentCount: 6
---

<p>Vamos a comenzar a escribir nuestro primer programa en Java. Para los que nunca hayáis programado, el primer programa que se suele ejecutar es uno que lo único que hace es escribir una frase en pantalla. Esta frase suele ser "&iexcl;Hola Mundo!" el origen de estas palabras lo podéis encontrar <a href="http://mundogeek.net/archivos/2005/08/04/%C2%A1hola-mundo/">aquí</a>.</p> <ul>     <li>En primer lugar, hay que abrir un editor de textos, como puede ser el de windows, o <a href="http://java-spain.com/node/2">utilizar un IDE como Eclipse o Netbeans</a>. En este caso utilizaremos Eclipse.</li>     <li>Después debemos crear un nuevo proyecto Java y dentro del proyecto, una clase que podemos llamar HolaMundo, con la primera letra siempre mayúscula.</li>     <li>A continuación empezamos a escribir código:</li> </ul>  <p>

```java
public class HolaMundo {
  public static void main(String[] args) {
    System.out.println("¡Hola Mundo!");
  }
}
```

Lo siguiente será compilar y ejecutar. Para ello pulsamos el botón de ejecutar <img width="34" height="23" align="absmiddle" src="/archivos/image/eclipse.gif" alt="botón" /></p>