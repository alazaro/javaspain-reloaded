---
title: "Jcalendar 1.4"
date: 2013-02-13
tags: []
author: "Miranda"
nid: 151
slug: "jcalendar-14"
commentCount: 0
---

Hola, estoy haciendo una aplicación en netbeans y requiere capturar fechas. Le agregue el JCalendar 1.4 pero no se como capturar la fecha. Le agrego el elemento jDateChooser pero no se como capturar esa fecha. El elemento se ajusta perfectamente. Toma el dia del sistema. La cosa es como capturar la fecha y enviarla a la bd.... de tanto andar me tope con esto:

package proyecto;

import com.toedter.calendar.JDateChooser;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.logging.Level;
import java.util.logging.Logger;


public class UtilFunctions {
    
    public static String convertToString(Date date){
    DateFormat df;
    String dateString = null;
    df = new SimpleDateFormat("dd/MM/yyyy");
    dateString = df.format(date);
    return dateString;
    }
    
    public static Date convertToDate(String stringDate){
        DateFormat df;
        Date       date = new Date();
        df = new SimpleDateFormat("dd/MM/yyyy");
        try {
            date = df.parse(stringDate);
        } catch (ParseException ex) {
            Logger.getLogger(UtilFunctions.class.getName()).log(Level.SEVERE, null, ex);
        }
        return date;
    }

No se como implementarla a mi jDateChooser.... o si alguien tiene otra forma.... ya no veo... no razono... mi cerebro ya no procesa. :-(
Ayuda por favor...