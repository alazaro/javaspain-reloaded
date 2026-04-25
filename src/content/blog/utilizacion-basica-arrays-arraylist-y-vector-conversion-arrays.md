---
title: "Utilización básica de arrays, ArrayList y Vector. Conversión de arrays."
date: 2010-02-02
updated: 2012-07-10
tags: ["Vector", "Java", "ejemplos", "Collections", "ArrayList", "array"]
author: "Álvaro Lázaro"
nid: 55
slug: "utilizacion-basica-arrays-arraylist-y-vector-conversion-arrays"
commentCount: 3
---

<p>Hoy el tema que nos ocupa es uno sencillo, pero que no debe pasarse por alto, por ser estas clases unas de las más usadas, dado su sencillo funcionamiento.</p>

<p>En primer lugar, vamos a inicializar un array de String, que como sabéis tiene longitud fija, lo que es un pequeño inconveniente a la hora de trabajar con algunos conjuntos de elementos. Para solucionar este problema, tenemos otras clases llamadas colecciones.</p>

<p>Dos de ellas son ArrayList y Vector. Un ArrayList es una implementación de la clase List, que es una colección que admite elementos duplicados y nulos, así como acceso por índice y otros métodos para trabajar con sus elementos. Vector también hereda de List es muy similar a ArrayList, con la diferencia de que la clase Vector es segura para trabajar con hilos (sincronizada). Esta ventaja penaliza ligeramente el rendimiento del Vector.</p>

<p>Antes de mostrar un ejemplo, añadir que a partir de la versión <strike>1.6</strike> 1.5 de Java, <strike>si no me equivoco</strike> (me equivoqué :P), se introdujeron las colecciones genéricas, que suponen una ventaja en cuanto a que soportan comprobación de tipos en tiempo de compilación. Para definir el tipo de la colección simplemente se añade el tipo del objeto entre los símbolos '<' y '>' (ej.: Vector<String>).</p>

<p>A continuación, un sencillo ejemplo de uso de estas clases.</p>
```java
import java.util.ArrayList;
import java.util.Iterator;
import java.util.Vector;

public class Test1 {

    public static void main(String[] args) {
        
        String[] arrayString = new String[]{"1", "2", "3", "4"};
        for (int i = 0; i < arrayString.length; i++) {
            System.out.println(arrayString[i]);
        }

        ArrayList<String> arrayList = new ArrayList<String>(arrayString.length);
        for (int i = 0; i < arrayString.length; i++) {
            arrayList.add(arrayString[i]);
        }

        Iterator it = arrayList.iterator();
        while(it.hasNext()) {
            System.out.println(it.next());
        }

        Vector<String> vector = new Vector<String>(arrayString.length);
        for (int i = 0; i < arrayString.length; i++) {
            vector.add(arrayString[i]);
        }

        it = vector.iterator();
        while(it.hasNext()) {
            System.out.println(it.next());
        }
    }
}
```