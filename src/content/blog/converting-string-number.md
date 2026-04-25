---
title: "Converting a String into a number"
date: 2010-07-30
updated: 2010-07-30
tags: ["String", "numbers", "Java"]
author: "Álvaro Lázaro"
nid: 65
slug: "converting-string-number"
commentCount: 0
---

<p>
	In this short and simple post we are going to explain how to get an <em>int</em> or <em>long</em> number from a <em>String</em>.</p>
<p>
	It is as easy as doing this:</p>

```java
int i = 0;
long l = 0;

String s = "100000";

try {

    // We get an int from s
    i = Integer.parseInt(s);

    // We get a long from s
    l = Long.parseLong(s);

} catch(NumberFormatException nfe) {

    System.err.println("The String " + s + " is not a valid number.");
    nfe.printStackTrace();

}
```