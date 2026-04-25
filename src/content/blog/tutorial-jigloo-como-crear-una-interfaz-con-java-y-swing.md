---
title: "Tutorial de Jigloo: cómo crear una interfaz con Java y Swing"
date: 2008-10-27
updated: 2010-09-02
tags: ["tutorial Jigloo", "Swing", "Jigloo", "Java", "interfaz"]
author: "Álvaro Lázaro"
nid: 17
slug: "tutorial-jigloo-como-crear-una-interfaz-con-java-y-swing"
commentCount: 3
---

<p>Hoy voy a postear la entrada más importante que he escrito desde que empecé el blog, un tutorial de <a href="/category/etiquetas/jigloo">Jigloo</a>, un editor de interfaces <a href="/category/etiquetas/java">Java</a> en <a href="/category/etiquetas/swing">Swing</a>. Hace unos días escribí un post sobre <a href="/jigloo-un-editor-interfaces-swing-para-eclipse">cómo instalar Jigloo</a>. Este tutorial es tan sólo una introducción, por lo que es recomendable que, una vez completado, intentéis "cacharrear" con el código e investigar las posibilidades que ofrece Swing y éste <a href="/category/etiquetas/plugin">plugin</a> en particular. Os recomendaría leer la <a href="http://java.sun.com/javase/6/docs/api/">API de Java</a>, pues es la clave para aprender a utilizar bien el lenguaje. Si detectáis algún error postead un comentario o mandadme un email a admin [_at_] java-spain [_dot_] com. Para ampliar las imágenes, simplemente pinchad sobre ellas.</p>

<ul>
    <li>En primer lugar, creamos un nuevo proyecto de Java y le asignamos un nombre, por ejemplo <strong>Tutorial Jigloo</strong>. No hace falta que cambiemos ninguna opción de las que viene seleccionada por defecto.</li>
    <li>A continuación pulsamos con el botón derecho en el proyecto y seleccionamos <em>New</em> &rarr; <em>GUI Forms </em>&rarr; <em>Swing</em> &rarr; <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JFrame.html" target="_blank"><em>JFrame</em></a>. Pulsamos siguiente y a continuación introducimos el nombre del paquete (gui, por ejemplo) y el nombre de la clase (<em>MainWindow</em>).</li>
</ul>
<p class="rtecenter"><a href="/archivos/image/tutorial_jigloo-01.png" target="_blank"><img width="400" height="383" align="middle" alt="tutorial_jigloo-01.png" src="/archivos/image/tutorial_jigloo-01.png" /></a></p>
<ul>
    <li>En este momento aparecerá una ventana dividida en dos, o con pestañas, según la configuración elegida. En el caso en que esté dividida, nos encontraremos con la parte gráfica arriba y la parte de código abajo. Hay una tercera parte donde podemos editar fácilmente las propiedades de cada elemento. Al crear el <em>JFrame</em> mediante el asistente, nos ha generado una ventana de 400 x 300 pixeles, y que contiene los métodos necesarios para que sea ejecutable (un constructor, un método main y un método inicializador de la interfaz). Estos métodos se podrán adaptar a las necesidades de cada uno, pero para este ejemplo lo dejaremos así.</li>
</ul>
<p class="rtecenter"><a href="/archivos/image/tutorial_jigloo-02.png" target="_blank"><img width="400" height="318" align="middle" alt="tutorial_jigloo-02.png" src="/archivos/image/tutorial_jigloo-02.png" /></a></p>
<ul>
    <li>Lo que vamos a realizar es un sencillo editor de textos con pestañas, pero de momento sólo la interfaz. Comenzaremos añadiendo un <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JSplitPane.html" target="_blank"><em>JSplitPane</em></a>. Para ello seleccionamos el botón JSplitPane que se encuentra en la pestaña de componentes o hacemos clic derecho &rarr;<em> Add&hellip; &rarr; Add containers&nbsp; &rarr; JSplitPane</em>. Podemos dejar las opciones por defecto o cambiar el nombre por alguno que nos guste más.</li>
</ul>
<p class="rtecenter"><a href="/archivos/image/tutorial_jigloo-03.png" target="_blank"><img width="400" height="337" src="/archivos/image/tutorial_jigloo-03.png" alt="tutorial_jigloo-03.png" /></a></p>
<ul>
    <li>A continuación añadiremos, a la izquierda un <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JScrollPane.html" target="_blank"><em>JScrollPane</em></a>, y a éste una <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JList.html" target="_blank"><em>JList</em> </a>y a la derecha un <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JTabbedPane.html" target="_blank"><em>JTabbedPane</em></a>, donde colocaremos el editor de textos. Para añadir el <em>JScrollPane</em>, seleccionamos el botón correspondiente en la pestaña de Containers y pinchamos en el <em>JSplitPane</em>. En la ventana que se abre, introducimos el nombre del scroll, desplegamos los <em>Constraints</em> y en el campo <em>position</em> seleccionamos <em>left</em>.</li>
</ul>
<p class="rtecenter"><a href="/archivos/image/tutorial_jigloo-04.png" target="_blank"><img width="400" height="337" src="/archivos/image/tutorial_jigloo-04.png" alt="tutorial_jigloo-04.png" /></a></p>
<ul>
    <li>Para añadir el <em>JTabbedPane</em>, hacemos lo mismo, recordando que se encuentra en la pestaña de <em>Containers</em>. En este caso, en el campo <em>position</em> seleccionaremos <em>right</em>. Colocamos la <em>JList</em> en el <em>JScrollPane</em> izquierdo.</li>
    <li>Añadimos el <a target="_blank" href="http://java.sun.com/javase/6/docs/api/javax/swing/JEditorPane.html"><em>JEditorPane</em></a> al <em>JScrollPane</em> derecho. El <em>JEditorPane</em>, es un panel en el que podemos editar texto plano, HTML y RTF. En próximas entregas lo veremos con más profundidad.</li>
    <li>Copiamos el <em>JScrollPane</em> con todos sus elementos, de manera que obtengamos una segunda pestaña. Cambiamos el nombre a los componentes, de forma que sea más intuitivo. Para esto es muy útil la herramienta de refactorización de Eclipse, o hacemos clic derecho en el componente y seleccionamos Rename.</li>
    <li>Ahora podemos cambiar los elementos de la lista, que no es más que un array de <em>Strings</em>. Esto lo realizamos directamente sobre el código. Pondremos el nombre de los archivos.</li>
</ul>
<p class="rtecenter"><a href="/archivos/image/tutorial_jigloo-05.png" target="_blank"><img width="400" height="318" src="/archivos/image/tutorial_jigloo-05.png" alt="tutorial_jigloo-05.png" /></a></p>
<ul>
    <li>Nos falta agregar una barra de menús, lo que haremos seleccionando <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JMenuBar.html" target="_blank"><em>JMenuBar</em></a> en la pestaña <em>Menu</em> y pinchando en la ventana. Al crear la barra nos creará también un <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JMenu.html" target="_blank"><em>JMenu</em></a>. Podremos cambiarle el nombre haciendo doble clic en él. Ahora tenemos que añadir los ítems del menú.</li>
    <li>Seleccionamos <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JMenuItem.html" target="_blank"><em>JMenuItem</em></a> y pinchamos sobre el menú <em>Archivo</em>. Nos aparecerá una ventana donde introduciremos el nombre del componente y el texto. Podemos incluir los siguientes ítems:<em> Nuevo, Abrir, Cerrar, Guardar, Guardar Como&hellip; </em>y <em>Salir.</em> Agregamos también algún <a href="http://java.sun.com/javase/6/docs/api/javax/swing/JSeparator.html" target="_blank"><em>JSeparator</em></a> debajo de <em>Cerrar</em> y <em>Guardar Como&hellip;</em></li>
    <li>Completamos los menús:
    <ul>
        <li><em>Edición &rarr; Copiar, Pegar</em></li>
        <li><em>Ayuda &rarr; Acerca de.., Ayuda</em></li>
    </ul>
    </li>
    <li>Por último, falta la barra de título. Esto se realiza en la pestaña<em> GUI Properties</em>, en el campo <em>title</em>. Más fácil imposible. En esta misma pestaña podemos cambiar el tamaño conservando, eso sí, el formato <em>[ancho, alto]</em>.</li>
</ul>
<p class="rtecenter"><a href="/archivos/image/tutorial_jigloo-06.png" target="_blank"><img width="400" height="317" src="/archivos/image/tutorial_jigloo-06.png" alt="tutorial_jigloo-06.png" /></a><br />
&nbsp;</p>
<p class="rtecenter">Segunda parte del tutorial: <a href="/tutorial-jigloo-segunda-parte-como-anadir-eventos-y-acciones-swing">Cómo añadir eventos en Swing con Jigloo</a></p>