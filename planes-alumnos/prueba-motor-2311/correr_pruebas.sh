#!/bin/sh
cd "/Users/luiyi/EDICION/3 PROYECTOS/Alumnos Trainer10x/PLANES/prueba-motor-2311"
python3 motor_estilo.py alvaro3-motor --ficha-marca "/Users/luiyi/Proyectos/amin/edicion-motor/luis/fichas/alumnos/mvwhioyco4lsrdw0.json" > alvaro3-motor/motor.log 2>&1
python3 motor_estilo.py carlos10-motor --ficha-marca "" > carlos10-motor/motor.log 2>&1
echo FIN > fin.txt
