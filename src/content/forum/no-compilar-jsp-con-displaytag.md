---
title: "No compilar JSP con displaytag"
date: 2013-04-06
tags: []
author: "kopelmannnico"
nid: 152
slug: "no-compilar-jsp-con-displaytag"
commentCount: 0
---

Hola a todos. De ante mano les agradezco mucho su ayuda, ya que estoy muy verde en todo éste tema y me está costando bastante...
Tengo un archivo JSP donde trabajo con una tabla de una librería displaytag.

Estas son las librerías que agregué:
commons-beanutils-1.8.3
commons-beanutils-1.8.3-javadoc
commons-beanutils-1.8.3-sources
commons-beanutils-bean-collections-1.8.3
commons-beanutils-core-1.8.3
commons-collections-3.2.1
commons-collections-3.2.1-javadoc
commons-collections-3.2.1-sources
commons-collections-testframework-3.2.1
commons-lang3-3.1
commons-lang3-3.1-javadoc
commons-lang3-3.1-sources
commons-lang3-3.1-tests
commons-logging-1.1.1
displaytag-1.2
displaytag-export-poi-1.2
displaytag-portlet-1.2
jstl
log4j
standard
Agregando las librerías en build/web/WEB-INF/lib y haciendo el clean and build ya me reconoce las funciones del displaytag en el JSP.
Pero no me tira una excepción al darle Run File al JSP.
El proyecto compila pero produce una excepción al correr el JSP.

Esta es la excepción:
Exception in thread "main" java.lang.NoClassDefFoundError: org/apache/commons/lang/UnhandledException

Ya no sé qué hacer profe para que funcione...

Una vez más les agradezco.

Saludos.

Nicolás.