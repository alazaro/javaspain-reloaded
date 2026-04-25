---
title: "Problemas con Java y Vuze (antes Azureus) en Mac OS X Leopard"
date: 2008-10-08
updated: 2009-01-26
tags: ["Vuze", "mac", "JVM", "Java Virtual Machine", "Java", "Azureus", "Mac OS"]
author: "Álvaro Lázaro"
nid: 11
slug: "problemas-con-java-y-vuze-antes-azureus-macos-x-leopard"
commentCount: 0
---

<p>Al utilizar <a href="http://www.vuze.com/app" target="_blank">Vuze</a> en MacOS X nos podemos encontrar con un problema: Vuze NO es compatible con la JVM de 64 bits, por tanto, si intentamos iniciar el programa no conseguirá arrancar. No aparecerá ninguna ventana de error, pero sí que quedará registrado en la consola de Leopard. La solución es fácil: tenemos que abrir la ventana de preferencias de java que se encuentra en  <span style="font-family: Courier New;">/Aplicaciones/Utilidades/Preferencias de Java.app</span> y cambiar el orden de preferencia de las Máquinas Virtuales de Java. Tendremos que seleccionar una que trabaje en 32 bits y colocarla en la posición superior de la lista inferior, la cual se refiere a las aplicaciones de escritorio.</p> <p><img width="580" height="393" align="middle" alt="" src="/archivos/image/Java_Preferences.png" /></p><p>De esta forma, podremos iniciar Vuze correctamente sin necesidad de tener que reiniciar el sistema.</p>