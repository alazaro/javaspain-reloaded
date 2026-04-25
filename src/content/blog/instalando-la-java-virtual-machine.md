---
title: "Instalando la Java Virtual Machine"
date: 2008-09-02
updated: 2008-09-05
tags: ["JVM", "Java Virtual Machine", "Java", "instalar"]
author: "Álvaro Lázaro"
nid: 8
slug: "instalando-la-java-virtual-machine"
commentCount: 0
---

<p>Cuando queramos compilar nuestro primer programa necesitaremos la Java Virtual Machine, que, dado que Java no es un lenguaje puramente compilado, es la encargada de ejecutar el bytecode generado por el compilador. Para más información sobre Java podéis visitar<a href="http://java.sun.com"> java.sun.com</a>.</p>
<p>Para finalizar de instalar Java, hay que configurar algunas variables del entorno, pero dependiendo de la instalación que se haya realizado es posible que ya estén configuradas. Para comprobarlo, abrimos una consola y escribimos java. Si os salen las instrucciones del comando, significa que ya está correctamente configurado. Si no encuentra el comando, entonces a continuación os dejo las instrucciones de configuración:</p>
<ul>
    <li>Para Linux, en el siguiente enlace hay un <a href="http://chamangt.wordpress.com/2008/03/03/configurar-variables-de-entorno-de-java/">tutorial</a>.</li>
    <li>Para Windows, la guía se encuentra <a href="http://www.it.uc3m.es/tlp/guia/guiaWinXP.html">aquí</a>, en el paso 3.</li>
    <li>En Mac, la configuración es automática, pero si no funciona, la configuración de Linux puede ser válida.</li>
</ul>
<p>La instalación de la JVM debería estar finalizada. Para comprobarlo finalmente podemos probar los comandos: <code>java, javac</code> y <code>javadoc</code></p>