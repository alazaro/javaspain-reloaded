---
title: "Tutorial de Jigloo - Segunda parte: cómo añadir eventos y acciones en Swing"
date: 2008-12-16
updated: 2010-06-18
tags: ["tutorial Jigloo", "Swing", "Jigloo", "Java", "interfaz", "eventos Swing"]
author: "Álvaro Lázaro"
nid: 19
slug: "tutorial-jigloo-segunda-parte-como-anadir-eventos-y-acciones-swing"
commentCount: 15
---

<p>Para completar la <a href="/tutorial-jigloo-como-crear-una-interfaz-con-java-y-swing">primera parte del tutorial</a>, procedemos a añadir eventos a las ventanas. Un evento es cada una de las acciones que realizamos sobre nuestro programa, desde pulsar un botón, situar el botón sobre un objeto o minimizar la ventana.</p>
<ul>
    <li>Antes de nada, vamos a completar la interfaz con un menú <i>Ayuda</i>, que contendrá dos ítems: <i>Ayuda</i> y <i>Acerca de...</i></li>
    <li>Lo siguiente es crear una ventana que será la que aparezca cuando pulsamos sobre el botón Acerca de...&nbsp; Pulsamos fuera de la ventana y seleccionamos <em>Add &rarr; Add Containers &rarr; JDialog</em><br />
    <br />
    <a href="/archivos/image/tut_jigloo_2_1.png" target="_blank"><img width="600" height="405" align="middle" src="/archivos/image/tut_jigloo_2_1.png" alt="tut_jigloo_2_1.png" /></a><br />
    &nbsp;</li>
    <li>Una vez que tenemos el <a target="_blank" href="http://java.sun.com/javase/6/docs/api/javax/swing/JDialog.html"><em>JDialog</em></a> creado, le asignamos un nombre, por ejemplo <em>vAcercaDe</em>. Le asignamos un <a target="_blank" href="http://java.sun.com/javase/6/docs/api/javax/swing/GroupLayout.html"><em>GroupLayout</em></a>, que se encuentra en la opción <em>Set Layout</em> que aparece cuando pinchamos con el botón derecho. Ponemos título y redimensionamos al tamaño adecuado y añadimos un <em>JLabel</em> y un botón (yo les llamaré <em>LabelAcercaDe</em> y <em>buttonOkAcercaDe</em> de forma que quede así:<br />
    <br />
    <a target="_blank" href="/archivos/image/tut_jigloo_2_2.png"><img width="600" height="591" align="middle" alt="tut_jigloo_2_2.png" src="/archivos/image/tut_jigloo_2_2.png" /></a><br />
    &nbsp;</li>
    <li>Ahora tenemos que añadir un evento que cierre la ventana cuando pulsemos el botón <em>OK</em>. Para ello seleccionamos <em>More Components&nbsp;&rarr; AbstractAction</em>. Podemos hacerlo a través de la barra de herramientas o mediante el menú contextual pinchando sobre el botón. Llamaré a la acción <em>accionCerrarAcercaDe</em>. Le asignaremos el texto "<em>OK</em>". A continuación tenemos que editar el código de la aplicación directamente. En la pestaña <em>Outline</em>, donde encontramos todos los elementos de la interfaz, buscamos la <em>accionCerrarAcercaDe</em> y la seleccionamos. Si tenemos el código delante, el cursor se situará sobre el fragmento correspondiente a este elemento. Ahí es donde tenemos que agregar lo siguiente:<br />
    <br />
<blockcode lang="java">getVAcercaDe().dispose();</blockcode><br />
    <br />
    <a href="/archivos/image/tut_jigloo_2_3.png" target="_blank"><img width="459" height="160" align="middle" src="/archivos/image/tut_jigloo_2_3.png" alt="tut_jigloo_2_3.png" /></a><br />
    &nbsp;</li>
    <li>Lo siguiente será añadir otra acción que abra la ventana que acabamos de crear. Entonces tendremos que repetir el proceso anterior, sólo que ahora añadiremos la acción al <em>itemAcercaDe</em>, que está dentro del menú <em>Ayuda</em>. Podremos encontrarlo en la pestaña <em>Outline</em>.<br />
    <br />
    <a target="_blank" href="/archivos/image/tut_jigloo_2_4.png"><img width="600" height="332" align="middle" alt="tut_jigloo_2_4.png" src="/archivos/image/tut_jigloo_2_4.png" /></a><br />
    &nbsp;</li>
    <li>La llamaremos <em>accionAcercaDe</em> y le asignaremos el texto "<em>Acerca de...</em>". Lo siguiente será añadir el código. Procedemos como antes, pero ahora lo que habrá que añadir será lo siguiente:<br />
    <br />
<blockcode lang="java">
getVAcercaDe().pack();
getVAcercaDe().setLocationRelativeTo(null);
getVAcercaDe().setVisible(true);</blockcode>
    </li>
    <li>Si ejecutamos la aplicación todo debería funcionar correctamente. Es posible que las ventanas no queden exactamente como aparecen en el editor, por lo que deberemos redimensionar los elementos necesarios. Si hay alguna duda más, mi correo está disponible para preguntas y sugerencias admin [_at_] java-spain [_dot_] com<br />
    <br />
    <a href="/archivos/image/tut_jigloo_2_5.png" target="_blank"><img width="300" height="232" align="left" src="/archivos/image/tut_jigloo_2_5.png" alt="tut_jigloo_2_5.png" /></a><a href="/archivos/image/tut_jigloo_2_6.png" target="_blank"><img width="300" height="139" align="right" src="/archivos/image/tut_jigloo_2_6.png" alt="tut_jigloo_2_6.png" /></a></li>
</ul><p style="clear:both"></p>
<p>
<strong>Actualización [04/08/2009]:</strong> Podéis descargar el código fuente: <a href="/archivos/file/MainWindow.java">MainWindow.java</a>
</p>