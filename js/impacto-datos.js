// Generado por generar_datos_impacto_web.py. No editar a mano.
window.REPORTE = {
 "periodo": {
  "nombre": "Primer año",
  "inicio": "2025-11-30",
  "aniversario": "2026-11-30",
  "corte": "2026-11-30",
  "respaldo": "backup_visits_para_v6b_2026-11-30.json"
 },
 "personas": 281,
 "personas_bruto": 296,
 "personas_espacios": 123,
 "personas_espacios_bruto": 129,
 "personas_diag": 106,
 "personas_servicio": 16,
 "espacios_diag": 19,
 "espacios_servicio": 3,
 "doble_conteo": {
  "pct": 5,
  "tasa": 0.05,
  "descuento": 15,
  "texto": "Ajuste por doble conteo. Una misma persona puede estar en más de un proyecto (por ejemplo, dos casas con los mismos habitantes) o asistir más de una vez a los talleres. Como hoy no hay un registro nominal que permita deduplicar, a las personas beneficiarias se les descuenta 5 % durante el primer año. Es un criterio arbitrario: se estima que hay poco cruce entre los proyectos, y 5 % es un descuento prudente. Se revisará cuando se pueda medir."
 },
 "orientaciones": 27,
 "asistentes": 140,
 "espacios": 22,
 "hogares": 14,
 "organizaciones": 8,
 "espacios_impl": 14,
 "visitas_diag": 19,
 "acciones": 256,
 "pct_mujeres_orient": 89,
 "talleres": 11,
 "plataformas_total": 13,
 "plataformas": 11,
 "sitios": 2,
 "cultivo": {
  "base_m2": 191.67,
  "nuevo_m2": 34.41,
  "total_m2": 226.08,
  "pct_crecimiento": 18,
  "por_implementar_m2": 112.72
 },
 "sistemas": {
  "compost_l": 4590.0,
  "compost_obras": 7,
  "agua_l": 180.0,
  "agua_obras": 1,
  "ruta_m2": 237.9,
  "arboles": 6
 },
 "por_mes": {
  "2025-12": {
   "orientaciones": 0,
   "talleres": 1,
   "asistentes": 35
  },
  "2026-01": {
   "orientaciones": 2,
   "talleres": 1,
   "asistentes": 16
  },
  "2026-02": {
   "orientaciones": 1,
   "talleres": 0,
   "asistentes": 0
  },
  "2026-03": {
   "orientaciones": 1,
   "talleres": 0,
   "asistentes": 0
  },
  "2026-04": {
   "orientaciones": 0,
   "talleres": 1,
   "asistentes": 2
  },
  "2026-06": {
   "orientaciones": 0,
   "talleres": 1,
   "asistentes": 4
  },
  "2026-07": {
   "orientaciones": 6,
   "talleres": 1,
   "asistentes": 33
  },
  "2026-08": {
   "orientaciones": 16,
   "talleres": 3,
   "asistentes": 6
  },
  "2026-09": {
   "orientaciones": 1,
   "talleres": 0,
   "asistentes": 0
  },
  "2026-11": {
   "orientaciones": 0,
   "talleres": 3,
   "asistentes": 44
  }
 },
 "talleres_por_lugar": {
  "Aucca": {
   "talleres": 2,
   "asistentes": 68
  },
  "Cecosf": {
   "talleres": 2,
   "asistentes": 41
  },
  "Chengdu": {
   "talleres": 1,
   "asistentes": 16
  },
  "Hogares": {
   "talleres": 6,
   "asistentes": 15
  }
 },
 "dron": {
  "total": 5,
  "audiovisual": 3,
  "fotografia": 2,
  "organizaciones": 3,
  "hogares": 2
 },
 "lineas": [
  {
   "key": "orientacion",
   "nombre": "Asesoría gratuita online",
   "realizados": 27,
   "clave": "89% de las personas son mujeres",
   "desc": "Conversación inicial gratuita y online (unos 20 minutos) para entender tu visión y tu contexto.",
   "url": "https://www.livlin.cl/servicios/conversacion-orientacion.html"
  },
  {
   "key": "visita",
   "nombre": "Visita diagnóstica",
   "realizados": 19,
   "clave": "14 de 19 pasaron a implementar (74%)",
   "desc": "Visita de 1-2 horas al espacio y habilitación básica en la plataforma de Indagación Regenerativa.",
   "url": "https://www.livlin.cl/servicios/visita-diagnostica.html"
  },
  {
   "key": "diseno",
   "nombre": "Diseño regenerativo",
   "realizados": 13,
   "clave": "13 planes completos · 5 con vuelo de dron",
   "desc": "Diseño y plan maestro del espacio, con servicio de dron opcional.",
   "url": "https://www.livlin.cl/servicios/diseno-regenerativo.html"
  },
  {
   "key": "huerto",
   "nombre": "Huerta Agroecológica",
   "realizados": 12,
   "clave": "34,4 m² de cultivo agroecológico urbano · 6 árboles frutales",
   "desc": "Asesoría e implementación de huerta agroecológica y tecnologías apropiadas para tu espacio.",
   "url": "https://www.livlin.cl/servicios/huerto-urbano.html"
  },
  {
   "key": "educacion",
   "nombre": "Educación ambiental",
   "realizados": 11,
   "clave": "140 asistentes en 9 lugares",
   "desc": "Talleres de educación ambiental para grupos familiares y público general.",
   "url": "https://www.livlin.cl/servicios/educacion-ambiental.html"
  },
  {
   "key": "facilitacion",
   "nombre": "Facilitación organizacional",
   "realizados": 1,
   "clave": "7 personas participaron",
   "desc": "Facilitación de grupos humanos para construir una Teoría de Cambio.",
   "url": "https://www.livlin.cl/servicios/facilitacion-organizacional.html"
  },
  {
   "key": "mel",
   "nombre": "Monitoreo, evaluación y aprendizaje (MEL)",
   "realizados": 3,
   "clave": "21 espacios con seguimiento · 44 avances registrados",
   "desc": "Plataforma colaborativa para acompañar el avance de un proyecto.",
   "url": "https://www.livlin.cl/servicios/monitoreo.html"
  },
  {
   "key": "digital",
   "nombre": "Soluciones digitales",
   "realizados": 13,
   "clave": "11 plataformas y 2 sitios web",
   "desc": "Desarrollo de soluciones digitales a medida para destrabar procesos humanos.",
   "url": "https://www.livlin.cl/servicios/soluciones-digitales.html"
  }
 ],
 "tipos": [
  {
   "nombre": "Casa con patio/jardín",
   "n": 10
  },
  {
   "nombre": "Organización o institución",
   "n": 3
  },
  {
   "nombre": "Centro comunitario",
   "n": 2
  },
  {
   "nombre": "Departamento con terraza",
   "n": 2
  },
  {
   "nombre": "Huerto comunitario",
   "n": 1
  },
  {
   "nombre": "Escuela / jardín infantil",
   "n": 1
  },
  {
   "nombre": "Comunidad / copropiedad",
   "n": 1
  },
  {
   "nombre": "Ecobarrio / terreno subdividido",
   "n": 1
  },
  {
   "nombre": "Terreno urbano en recuperación",
   "n": 1
  }
 ],
 "territorio": {
  "cuencas": [
   {
    "nombre": "Río Maipo",
    "espacios": 17,
    "implementados": 12,
    "personas": 106,
    "cultivo_nuevo_m2": 31.9,
    "acciones": 216,
    "comunas": [
     "La Pintana",
     "La Reina",
     "Las Condes",
     "Maipú",
     "Providencia",
     "San Miguel",
     "Santiago",
     "Talagante",
     "Ñuñoa"
    ],
    "hijos": [
     {
      "nombre": "Mapocho Bajo",
      "espacios": 17
     }
    ]
   },
   {
    "nombre": "Costeras entre Aconcagua y Maipo",
    "espacios": 4,
    "implementados": 1,
    "personas": 5,
    "cultivo_nuevo_m2": 0.51,
    "acciones": 20,
    "comunas": [
     "Algarrobo",
     "El Quisco",
     "Reñaca",
     "Valparaíso"
    ],
    "hijos": [
     {
      "nombre": "Lago Peñuelas",
      "espacios": 1
     },
     {
      "nombre": "E. Casablanca y E. San Jeronimo (Incl.)",
      "espacios": 1
     },
     {
      "nombre": "E. del Rosario (Incl.) a R. Maipo",
      "espacios": 1
     },
     {
      "nombre": "E. Marga-Marga",
      "espacios": 1
     }
    ]
   },
   {
    "nombre": "Costeras entre Maipo y Rapel",
    "espacios": 1,
    "implementados": 1,
    "personas": 11,
    "cultivo_nuevo_m2": 2.0,
    "acciones": 20,
    "comunas": [
     "Santo Domingo"
    ],
    "hijos": [
     {
      "nombre": "Estero Yali",
      "espacios": 1
     }
    ]
   }
  ],
  "subcuencas": [
   {
    "nombre": "Mapocho Bajo",
    "espacios": 17,
    "implementados": 12,
    "personas": 106,
    "cultivo_nuevo_m2": 31.9,
    "acciones": 216,
    "comunas": [
     "La Pintana",
     "La Reina",
     "Las Condes",
     "Maipú",
     "Providencia",
     "San Miguel",
     "Santiago",
     "Talagante",
     "Ñuñoa"
    ],
    "hijos": []
   },
   {
    "nombre": "Estero Yali",
    "espacios": 1,
    "implementados": 1,
    "personas": 11,
    "cultivo_nuevo_m2": 2.0,
    "acciones": 20,
    "comunas": [
     "Santo Domingo"
    ],
    "hijos": []
   },
   {
    "nombre": "Lago Peñuelas",
    "espacios": 1,
    "implementados": 0,
    "personas": 1,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 0,
    "comunas": [
     "Valparaíso"
    ],
    "hijos": []
   },
   {
    "nombre": "E. Casablanca y E. San Jeronimo (Incl.)",
    "espacios": 1,
    "implementados": 1,
    "personas": 1,
    "cultivo_nuevo_m2": 0.51,
    "acciones": 20,
    "comunas": [
     "Algarrobo"
    ],
    "hijos": []
   },
   {
    "nombre": "E. del Rosario (Incl.) a R. Maipo",
    "espacios": 1,
    "implementados": 0,
    "personas": 1,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 0,
    "comunas": [
     "El Quisco"
    ],
    "hijos": []
   },
   {
    "nombre": "E. Marga-Marga",
    "espacios": 1,
    "implementados": 0,
    "personas": 2,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 0,
    "comunas": [
     "Reñaca"
    ],
    "hijos": []
   }
  ],
  "comunas": [
   {
    "nombre": "Providencia",
    "espacios": 4,
    "implementados": 4,
    "personas": 18,
    "cultivo_nuevo_m2": 9.92,
    "acciones": 72,
    "comunas": [
     "Providencia"
    ],
    "hijos": []
   },
   {
    "nombre": "La Reina",
    "espacios": 3,
    "implementados": 3,
    "personas": 10,
    "cultivo_nuevo_m2": 4.89,
    "acciones": 38,
    "comunas": [
     "La Reina"
    ],
    "hijos": []
   },
   {
    "nombre": "Talagante",
    "espacios": 2,
    "implementados": 1,
    "personas": 11,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 23,
    "comunas": [
     "Talagante"
    ],
    "hijos": []
   },
   {
    "nombre": "Las Condes",
    "espacios": 2,
    "implementados": 1,
    "personas": 6,
    "cultivo_nuevo_m2": 2.65,
    "acciones": 21,
    "comunas": [
     "Las Condes"
    ],
    "hijos": []
   },
   {
    "nombre": "Ñuñoa",
    "espacios": 2,
    "implementados": 1,
    "personas": 43,
    "cultivo_nuevo_m2": 10.2,
    "acciones": 31,
    "comunas": [
     "Ñuñoa"
    ],
    "hijos": []
   },
   {
    "nombre": "La Pintana",
    "espacios": 1,
    "implementados": 0,
    "personas": 7,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 2,
    "comunas": [
     "La Pintana"
    ],
    "hijos": []
   },
   {
    "nombre": "Maipú",
    "espacios": 1,
    "implementados": 1,
    "personas": 3,
    "cultivo_nuevo_m2": 3.99,
    "acciones": 10,
    "comunas": [
     "Maipú"
    ],
    "hijos": []
   },
   {
    "nombre": "Santo Domingo",
    "espacios": 1,
    "implementados": 1,
    "personas": 11,
    "cultivo_nuevo_m2": 2.0,
    "acciones": 20,
    "comunas": [
     "Santo Domingo"
    ],
    "hijos": []
   },
   {
    "nombre": "San Miguel",
    "espacios": 1,
    "implementados": 1,
    "personas": 2,
    "cultivo_nuevo_m2": 0.25,
    "acciones": 19,
    "comunas": [
     "San Miguel"
    ],
    "hijos": []
   },
   {
    "nombre": "Valparaíso",
    "espacios": 1,
    "implementados": 0,
    "personas": 1,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 0,
    "comunas": [
     "Valparaíso"
    ],
    "hijos": []
   },
   {
    "nombre": "Algarrobo",
    "espacios": 1,
    "implementados": 1,
    "personas": 1,
    "cultivo_nuevo_m2": 0.51,
    "acciones": 20,
    "comunas": [
     "Algarrobo"
    ],
    "hijos": []
   },
   {
    "nombre": "El Quisco",
    "espacios": 1,
    "implementados": 0,
    "personas": 1,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 0,
    "comunas": [
     "El Quisco"
    ],
    "hijos": []
   },
   {
    "nombre": "Reñaca",
    "espacios": 1,
    "implementados": 0,
    "personas": 2,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 0,
    "comunas": [
     "Reñaca"
    ],
    "hijos": []
   },
   {
    "nombre": "Santiago",
    "espacios": 1,
    "implementados": 0,
    "personas": 7,
    "cultivo_nuevo_m2": 0.0,
    "acciones": 0,
    "comunas": [
     "Santiago"
    ],
    "hijos": []
   }
  ],
  "regiones": [
   {
    "nombre": "Región Metropolitana",
    "espacios": 17,
    "implementados": 12,
    "personas": 106,
    "cultivo_nuevo_m2": 31.9,
    "acciones": 216,
    "comunas": [
     "La Pintana",
     "La Reina",
     "Las Condes",
     "Maipú",
     "Providencia",
     "San Miguel",
     "Santiago",
     "Talagante",
     "Ñuñoa"
    ],
    "hijos": []
   },
   {
    "nombre": "Región de Valparaíso",
    "espacios": 5,
    "implementados": 2,
    "personas": 16,
    "cultivo_nuevo_m2": 2.51,
    "acciones": 40,
    "comunas": [
     "Algarrobo",
     "El Quisco",
     "Reñaca",
     "Santo Domingo",
     "Valparaíso"
    ],
    "hijos": []
   }
  ]
 },
 "personas_impl": 76,
 "personas_impl_bruto": 80,
 "mujeres_impl": 46,
 "pct_mujeres_impl": 57,
 "pct_mujeres_diag": 56,
 "mujeres_diag": 72,
 "mujeres_total": 96,
 "personas_genero": 156,
 "pct_mujeres": 62,
 "petalos": [
  {
   "i": 0,
   "nombre": "Manejo de la Tierra y la Naturaleza",
   "subtitulo": "huertos biointensivos, bosques comestibles, conservación de semillas, agroecología, agroforestería y cosecha de agua",
   "ini": 2.84,
   "act": 5.41,
   "pot": 8.74,
   "acc_impl": 77,
   "espacios_total": 19,
   "espacios_obs": 15,
   "espacios_pot": 19,
   "espacios_impl": 14,
   "acciones_obs": 124,
   "acciones_pot": 342,
   "acciones_impl": 77,
   "top_obs": [
    {
     "accion": "Cerrar la llave al lavar platos",
     "n": 6
    },
    {
     "accion": "Guardar semillas en casa",
     "n": 5
    },
    {
     "accion": "Duchas cortas",
     "n": 5
    }
   ],
   "top_pot": [
    {
     "accion": "Cultivo de variedades locales",
     "n": 12
    },
    {
     "accion": "Jardines para abejas nativas",
     "n": 11
    },
    {
     "accion": "Guardar semillas en casa",
     "n": 10
    }
   ],
   "impl": [
    {
     "accion": "Guardar semillas en casa",
     "n": 6
    },
    {
     "accion": "Cultivo de variedades locales",
     "n": 6
    },
    {
     "accion": "Mantención del patio ordenado",
     "n": 5
    },
    {
     "accion": "germinar semillas para su cultivo",
     "n": 5
    },
    {
     "accion": "Camas de cultivo autorregantes",
     "n": 4
    },
    {
     "accion": "Plantación de árboles frutales urbanos",
     "n": 3
    },
    {
     "accion": "Intercambio de plantas entre vecinos",
     "n": 3
    },
    {
     "accion": "Guerrilla gardening",
     "n": 3
    },
    {
     "accion": "Vermicompostaje doméstico",
     "n": 3
    },
    {
     "accion": "Plantas que den sombra",
     "n": 3
    },
    {
     "accion": "Corredores de polinizadores",
     "n": 2
    },
    {
     "accion": "Jardines medicinales urbanos",
     "n": 2
    }
   ],
   "casos": [
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Camas de cultivo autorregantes",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Refugios para insectos",
     "publico": true
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Camas de cultivo autorregantes",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Guardar semillas en casa",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Intercambio de plantas entre vecinos",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Macetas de cultivo de lechugas",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Mantención del patio ordenado",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Mejorar sistema de recolección de agua. Ponerle un filtro.",
     "publico": false
    }
   ],
   "acciones": [
    {
     "a": "Cultivo de variedades locales",
     "o": 2,
     "p": 12,
     "i": 6,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en Algarrobo",
      "Hogar en La Reina",
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Guardar semillas en casa",
     "o": 5,
     "p": 10,
     "i": 6,
     "esp": [
      "Hogar en Algarrobo",
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en San Miguel",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Mantención del patio ordenado",
     "o": 2,
     "p": 7,
     "i": 5,
     "esp": [
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Maipú",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "germinar semillas para su cultivo",
     "o": 1,
     "p": 5,
     "i": 5,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en Algarrobo",
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Camas de cultivo autorregantes",
     "o": 0,
     "p": 3,
     "i": 4,
     "esp": [
      "Aucca",
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Plantación de árboles frutales urbanos",
     "o": 5,
     "p": 7,
     "i": 3,
     "esp": [
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Vermicompostaje doméstico",
     "o": 3,
     "p": 7,
     "i": 3,
     "esp": [
      "Hogar en La Reina",
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Guerrilla gardening",
     "o": 1,
     "p": 5,
     "i": 3,
     "esp": [
      "Edificio Nova",
      "Lavaseco Florencia",
      "Rende Bú Café"
     ]
    },
    {
     "a": "Plantas que den sombra",
     "o": 1,
     "p": 5,
     "i": 3,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en La Reina",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Intercambio de plantas entre vecinos",
     "o": 2,
     "p": 2,
     "i": 3,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en Las Condes",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Corredores de polinizadores",
     "o": 3,
     "p": 9,
     "i": 2,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Jardines medicinales urbanos",
     "o": 3,
     "p": 6,
     "i": 2,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Compostera doméstica",
     "o": 1,
     "p": 3,
     "i": 2,
     "esp": [
      "Hogar en La Reina",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Reproducción de especies vegetales",
     "o": 3,
     "p": 2,
     "i": 2,
     "esp": [
      "Hogar en La Reina",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Huertos en macetas recicladas",
     "o": 2,
     "p": 9,
     "i": 1,
     "esp": [
      "Rende Bú Café"
     ]
    },
    {
     "a": "Camas de cultivo biointensivo",
     "o": 1,
     "p": 8,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Refugios para insectos",
     "o": 1,
     "p": 8,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Intercambio de semillas entre vecinos",
     "o": 2,
     "p": 7,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Huertos en balcones y terrazas",
     "o": 3,
     "p": 6,
     "i": 1,
     "esp": [
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Plantación de especies nativas en jardines",
     "o": 2,
     "p": 6,
     "i": 1,
     "esp": [
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Reutilizar agua para riego",
     "o": 2,
     "p": 6,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Huertos en patios comunitarios",
     "o": 1,
     "p": 6,
     "i": 1,
     "esp": [
      "Edificio Nova"
     ]
    },
    {
     "a": "Mejorar sistema de recolección de agua. Ponerle un filtro.",
     "o": 0,
     "p": 5,
     "i": 1,
     "esp": [
      "Hogar en Las Condes"
     ]
    },
    {
     "a": "Bibliotecas de semillas",
     "o": 1,
     "p": 4,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Riego por goteo casero",
     "o": 1,
     "p": 4,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Compostaje comunitario en el barrio",
     "o": 1,
     "p": 3,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Girasoles en el jardín exterior",
     "o": 0,
     "p": 3,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Huertos en espacios públicos recuperados",
     "o": 1,
     "p": 2,
     "i": 1,
     "esp": [
      "Lavaseco Florencia"
     ]
    },
    {
     "a": "Vivero y almácigos",
     "o": 1,
     "p": 2,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Cobertura del suelo con residuos orgánicos",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Espacio habilitado para cultivar girasoles",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Maipú"
     ]
    },
    {
     "a": "Habilitación de espacio de cultivo en el patio exterior con riego con manguera",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Habilitación de espacio de cultivo en la logia del patio interior con riego con manguera",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Habilitación de la jardinera de cultivo con hortalizas",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Restauración de quebrada o corredor ripariano",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Trasplante de flores a las camas de cultivo",
     "o": 1,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Maipú"
     ]
    },
    {
     "a": "Compostaje sin lombrices",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Habilitación de cama de cultivo grande (3 m × 1,2 m)",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Maipú"
     ]
    },
    {
     "a": "Habilitación de cama de cultivo pequeña (97 cm × 40 cm)",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Maipú"
     ]
    },
    {
     "a": "Limpieza de microplásticos en la zona de cultivo (mulch de una intervención anterior)",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Maipú"
     ]
    },
    {
     "a": "Macetas de cultivo de lechugas",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Las Condes"
     ]
    },
    {
     "a": "Macetas de cultivo en geotextil",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Jardines para abejas nativas",
     "o": 2,
     "p": 11,
     "i": 0,
     "esp": []
    },
    {
     "a": "Jardines comestibles en patios pequeños",
     "o": 2,
     "p": 9,
     "i": 0,
     "esp": []
    },
    {
     "a": "Huertos verticales en muros o cercos",
     "o": 2,
     "p": 8,
     "i": 0,
     "esp": []
    },
    {
     "a": "Barriles recolectores de agua",
     "o": 3,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Captación de agua lluvia en casas",
     "o": 2,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Propagación de plantas nativas",
     "o": 1,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cultivo de microgreens",
     "o": 0,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Microhuertos en ventanas",
     "o": 0,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Asociación y rotación de cultivos",
     "o": 1,
     "p": 6,
     "i": 0,
     "esp": []
    },
    {
     "a": "Germinados en casa",
     "o": 1,
     "p": 6,
     "i": 0,
     "esp": []
    },
    {
     "a": "Jardines aromáticos",
     "o": 1,
     "p": 6,
     "i": 0,
     "esp": []
    },
    {
     "a": "Milpa (maíz, poroto y zapallo)",
     "o": 1,
     "p": 6,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cultivo de hongos comestibles",
     "o": 1,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Compostaje en baldes",
     "o": 4,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Multiplicación de plantas por esquejes",
     "o": 3,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Siembra directa sin labranza (Fukuoka)",
     "o": 1,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Captación de agua lluvia en edificios",
     "o": 0,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Uso de microorganismos eficientes",
     "o": 0,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Reutilización de aguas grises para riego",
     "o": 3,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Acolchado del suelo (mulch)",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bancos comunitarios de semillas",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bebederos para aves",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bosque comestible (food forest)",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Espiral de hierbas",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Hacer Infografías y Letreros",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Jardines de mariposas",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Micro zanjas de infiltración",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Duchas cortas",
     "o": 5,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Creación de suelo vivo en macetas",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Fabricación de té de compost",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Huertos escolares",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cultivo en bolsas de cultivo o contenedores textiles",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Huertos en azoteas o techos planos",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cerrar la llave al lavar platos",
     "o": 6,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cultivo de plantas de interior y suculentas",
     "o": 4,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Sistemas de infiltración en patios",
     "o": 2,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Núcleos de agroforestería sintrópica",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Poda y cobertura (chop and drop)",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Vivero comunitario de plantas nativas",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Control de cárcavas y erosión",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cultivo de setas en café reciclado",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Hortalizas en macetas y áreas con flores",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Micro humedales artificiales",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Núcleo de bosque Miyawaki",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Tranque o acumulador de escorrentía",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Zanjas de infiltración en curvas de nivel",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 1, 'accion': 'Espacio habilitado para cultivar girasoles', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 1, 'accion': 'Habilitación de cama de cultivo pequeña (97 cm × 40 cm)', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 1, 'accion': 'Hacer Infografías y Letreros', 'descripcion': 'Muestra gráficamente información clave para sostener procesos y orientar'}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 1, 'accion': 'Organizar una zona del jardín con las plantas', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 1, 'accion': 'Trasplante de flores a las camas de cultivo', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 2, 'accion': 'Compostaje sin lombrices', 'descripcion': 'Espacio para hacer tierra de hojas y poder compostar los residuos orgánicos'}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 2, 'accion': 'Habilitación de cama de cultivo grande (3 m × 1,2 m)', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 2, 'accion': 'Huerta', 'descripcion': 'Espacio dedicado al cultivo de alimientos'}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 2, 'accion': 'Limpieza de microplásticos en la zona de cultivo (mulch de una intervención anterior)', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 2, 'accion': 'Mejorar sistema de recolección de agua. Ponerle un filtro.', 'descripcion': 'Mejorar infraestructura actual de cosecha de agua lluvia'}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bolas de semillas (nendo dango)",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Compost propio",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Compostaje bokashi",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Compostaje de residuos orgánicos del liceo y de la comunidad del liceo",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cortina cortaviento multipropósito",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Flores en todos los bordes del patio y alcachofas",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Huertos en centros culturales",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Hügelkultur (bancal de troncos)",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Reparar fugas de agua",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Restauración de pequeños espacios degradados",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Segunda zona de compostaje en otro lugar de la casa",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Uso de bioles y biofertilizantes",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Zona de huerta en el fondo del patio",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    }
   ]
  },
  {
   "i": 1,
   "nombre": "Ambientes Construidos",
   "subtitulo": "diseño solar pasivo, materiales de construcción naturales, manejo del agua y reciclaje de desechos, y construcción resiliente",
   "ini": 2.32,
   "act": 3.3,
   "pot": 5.79,
   "acc_impl": 14,
   "espacios_total": 19,
   "espacios_obs": 13,
   "espacios_pot": 18,
   "espacios_impl": 8,
   "acciones_obs": 53,
   "acciones_pot": 83,
   "acciones_impl": 14,
   "top_obs": [
    {
     "accion": "Reutilización de contenedores",
     "n": 5
    },
    {
     "accion": "Ventilación cruzada en viviendas",
     "n": 5
    },
    {
     "accion": "Construcción con materiales reciclados",
     "n": 4
    }
   ],
   "top_pot": [
    {
     "accion": "Sombreamiento natural con plantas",
     "n": 8
    },
    {
     "accion": "Uso de pallets para jardinería",
     "n": 7
    },
    {
     "accion": "Sendero interpretativo",
     "n": 5
    }
   ],
   "impl": [
    {
     "accion": "Sendero interpretativo",
     "n": 2
    },
    {
     "accion": "Balcones verdes",
     "n": 2
    },
    {
     "accion": "Muros verdes",
     "n": 2
    },
    {
     "accion": "Mejora de la puerta que separa la zona del gas de los artículos (orden del espacio)",
     "n": 1
    },
    {
     "accion": "Jardines verticales comestibles",
     "n": 1
    },
    {
     "accion": "Uso de pallets para jardinería",
     "n": 1
    },
    {
     "accion": "Escaleras y senderos con materiales reutilizados",
     "n": 1
    },
    {
     "accion": "Cercos vivos",
     "n": 1
    },
    {
     "accion": "Huertos en condominios",
     "n": 1
    },
    {
     "accion": "Sombreamiento natural con plantas",
     "n": 1
    },
    {
     "accion": "Cobertizo o bodega de herramientas",
     "n": 1
    }
   ],
   "casos": [
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Sendero interpretativo",
     "publico": true
    },
    {
     "espacio": "Hogar en Maipú",
     "comuna": "Maipú",
     "accion": "Mejora de la puerta que separa la zona del gas de los artículos (orden del espacio)",
     "publico": false
    },
    {
     "espacio": "Hogar en San Miguel",
     "comuna": "San Miguel",
     "accion": "Balcones verdes",
     "publico": false
    },
    {
     "espacio": "Hogar en San Miguel",
     "comuna": "San Miguel",
     "accion": "Jardines verticales comestibles",
     "publico": false
    },
    {
     "espacio": "Rende Bú Café",
     "comuna": "Providencia",
     "accion": "Muros verdes",
     "publico": true
    },
    {
     "espacio": "Hogar en Algarrobo",
     "comuna": "Algarrobo",
     "accion": "Escaleras y senderos con materiales reutilizados",
     "publico": false
    },
    {
     "espacio": "Hogar en Algarrobo",
     "comuna": "Algarrobo",
     "accion": "Sendero interpretativo",
     "publico": false
    },
    {
     "espacio": "Hogar en Algarrobo",
     "comuna": "Algarrobo",
     "accion": "Uso de pallets para jardinería",
     "publico": false
    }
   ],
   "acciones": [
    {
     "a": "Muros verdes",
     "o": 3,
     "p": 5,
     "i": 2,
     "esp": [
      "Hogar en Providencia",
      "Rende Bú Café"
     ]
    },
    {
     "a": "Sendero interpretativo",
     "o": 0,
     "p": 5,
     "i": 2,
     "esp": [
      "Aucca",
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Balcones verdes",
     "o": 0,
     "p": 2,
     "i": 2,
     "esp": [
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Sombreamiento natural con plantas",
     "o": 3,
     "p": 8,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Uso de pallets para jardinería",
     "o": 2,
     "p": 7,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Huertos en condominios",
     "o": 0,
     "p": 4,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Escaleras y senderos con materiales reutilizados",
     "o": 1,
     "p": 3,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Cobertizo o bodega de herramientas",
     "o": 0,
     "p": 2,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Cercos vivos",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Jardines verticales comestibles",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Mejora de la puerta que separa la zona del gas de los artículos (orden del espacio)",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Hogar en Maipú"
     ]
    },
    {
     "a": "Construcción con materiales reciclados",
     "o": 4,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Talleres compartidos",
     "o": 3,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Muros interiores de tierra o barro",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Pinturas naturales",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Espacios de compostaje en edificios",
     "o": 0,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Pérgolas verdes",
     "o": 0,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Uso de materiales naturales en remodelaciones",
     "o": 3,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Aislación con materiales naturales",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bancas y zonas de encuentro con materiales naturales",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Techumbre con captación de lluvia integrada",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Aislación térmica del techo",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Hermeticidad de ventanas y puertas",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Techos verdes",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Reutilización de contenedores",
     "o": 5,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Diseño solar pasivo",
     "o": 4,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Patios interiores con vegetación",
     "o": 4,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Enredaderas en fachadas",
     "o": 3,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Baño seco compostero",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bioconstrucción en ampliaciones",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cerco o soportes que marcan los bordes de la huerta",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Construcción de mini invernaderos",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Muro Trombe",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Muro de contención en ladera",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Uso de ventanas recicladas para invernaderos",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 1, 'accion': 'Mejora de la puerta que separa la zona del gas de los artículos (orden del espacio)', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Ventilación cruzada en viviendas",
     "o": 5,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Baño seco",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cocinas comunitarias",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Invernadero doméstico",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Mobiliario del huerto con maderas recuperadas",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Pisos permeables y senderos con grava o pasto",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    }
   ]
  },
  {
   "i": 2,
   "nombre": "Herramientas y Tecnología",
   "subtitulo": "reutilización y reciclaje creativo, herramientas manuales, bicicletas, cocinas eficientes, biochar y energías renovables a pequeña escala",
   "ini": 2.95,
   "act": 3.57,
   "pot": 6.63,
   "acc_impl": 18,
   "espacios_total": 19,
   "espacios_obs": 16,
   "espacios_pot": 17,
   "espacios_impl": 6,
   "acciones_obs": 68,
   "acciones_pot": 114,
   "acciones_impl": 18,
   "top_obs": [
    {
     "accion": "Reciclaje",
     "n": 11
    },
    {
     "accion": "Apagar luces cuando no se usan",
     "n": 9
    },
    {
     "accion": "Usar ampolletas LED",
     "n": 8
    }
   ],
   "top_pot": [
    {
     "accion": "Paneles solares domésticos",
     "n": 10
    },
    {
     "accion": "Deshidratación solar",
     "n": 10
    },
    {
     "accion": "Sistemas de almacenamiento de agua",
     "n": 9
    }
   ],
   "impl": [
    {
     "accion": "Mejora de la zona de reciclaje",
     "n": 4
    },
    {
     "accion": "Bitácora del huerto (digital o en cuaderno)",
     "n": 2
    },
    {
     "accion": "Página web del espacio",
     "n": 1
    },
    {
     "accion": "Sistemas de riego automatizado de bajo consumo",
     "n": 1
    },
    {
     "accion": "Cargadores solares",
     "n": 1
    },
    {
     "accion": "Paneles solares domésticos",
     "n": 1
    },
    {
     "accion": "Filtros de agua domésticos",
     "n": 1
    },
    {
     "accion": "Sistemas solares portátiles",
     "n": 1
    },
    {
     "accion": "Carros para transportar cosechas",
     "n": 1
    },
    {
     "accion": "Aerogenerador eólico doméstico",
     "n": 1
    },
    {
     "accion": "Secadores solares de alimentos",
     "n": 1
    },
    {
     "accion": "Reciclaje",
     "n": 1
    }
   ],
   "casos": [
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Página web del espacio",
     "publico": true
    },
    {
     "espacio": "Hogar en Maipú",
     "comuna": "Maipú",
     "accion": "Mejora de la zona de reciclaje",
     "publico": false
    },
    {
     "espacio": "Hogar en San Miguel",
     "comuna": "San Miguel",
     "accion": "Bitácora del huerto (digital o en cuaderno)",
     "publico": false
    },
    {
     "espacio": "Hogar en San Miguel",
     "comuna": "San Miguel",
     "accion": "Mejora de la zona de reciclaje",
     "publico": false
    },
    {
     "espacio": "Hogar en Algarrobo",
     "comuna": "Algarrobo",
     "accion": "Mejora de la zona de reciclaje",
     "publico": false
    },
    {
     "espacio": "Hogar en Algarrobo",
     "comuna": "Algarrobo",
     "accion": "Sistemas de riego automatizado de bajo consumo",
     "publico": false
    },
    {
     "espacio": "Hogar en Providencia",
     "comuna": "Providencia",
     "accion": "Aerogenerador eólico doméstico",
     "publico": false
    },
    {
     "espacio": "Hogar en Providencia",
     "comuna": "Providencia",
     "accion": "Bitácora del huerto (digital o en cuaderno)",
     "publico": false
    }
   ],
   "acciones": [
    {
     "a": "Mejora de la zona de reciclaje",
     "o": 2,
     "p": 6,
     "i": 4,
     "esp": [
      "Hogar en Algarrobo",
      "Hogar en Maipú",
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Bitácora del huerto (digital o en cuaderno)",
     "o": 0,
     "p": 3,
     "i": 2,
     "esp": [
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Deshidratación solar",
     "o": 1,
     "p": 10,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Paneles solares domésticos",
     "o": 1,
     "p": 10,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Sistemas solares portátiles",
     "o": 2,
     "p": 7,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Usar ampolletas LED",
     "o": 8,
     "p": 6,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Filtros de agua domésticos",
     "o": 2,
     "p": 5,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Sistemas de riego automatizado de bajo consumo",
     "o": 1,
     "p": 5,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Secadores solares de alimentos",
     "o": 1,
     "p": 4,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Reciclaje",
     "o": 11,
     "p": 3,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Carros para transportar cosechas",
     "o": 1,
     "p": 2,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Cargadores solares",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Aerogenerador eólico doméstico",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Página web del espacio",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Sistemas de almacenamiento de agua",
     "o": 2,
     "p": 9,
     "i": 0,
     "esp": []
    },
    {
     "a": "Usar electrodomésticos de bajo consumo",
     "o": 5,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Fermentación de alimentos",
     "o": 2,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Desconectar cargadores",
     "o": 3,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Usar regletas con interruptor",
     "o": 1,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Calentadores solares de agua",
     "o": 0,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Conservas caseras",
     "o": 2,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Almacenamiento natural de alimentos",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cocinas solares",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Refrigeración pasiva",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Sensores de humedad del suelo",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Sistemas de captación de condensación",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Apagar luces cuando no se usan",
     "o": 9,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Estufas rocket",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Uso de bicicleta",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 1, 'accion': 'Mejora de la zona de reciclaje', 'descripcion': ''}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Uso transporte público",
     "o": 5,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Biofiltros de aguas grises",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Hornos de barro urbanos",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Reciclaje con el camión de reciclado de la municipalidad de Maipú",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Talleres comunitarios de reparación de bicicletas",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    }
   ]
  },
  {
   "i": 3,
   "nombre": "Educación y Cultura",
   "subtitulo": "educación alternativa, artes y música participativa, ecología social, investigación activa y cultura de la transición",
   "ini": 3.05,
   "act": 5.03,
   "pot": 8.84,
   "acc_impl": 39,
   "espacios_total": 19,
   "espacios_obs": 14,
   "espacios_pot": 19,
   "espacios_impl": 11,
   "acciones_obs": 74,
   "acciones_pot": 184,
   "acciones_impl": 39,
   "top_obs": [
    {
     "accion": "Actividades artísticas comunitarias en el territorio",
     "n": 5
    },
    {
     "accion": "Aprendizaje basado en huertos",
     "n": 5
    },
    {
     "accion": "Mingas comunitarias",
     "n": 4
    }
   ],
   "top_pot": [
    {
     "accion": "Redes de huertos urbanos",
     "n": 13
    },
    {
     "accion": "Aprendizaje basado en huertos",
     "n": 13
    },
    {
     "accion": "Talleres de huertos urbanos",
     "n": 11
    }
   ],
   "impl": [
    {
     "accion": "Capacitación comunitaria en manejo de huerta, compostera y plantas medicinales",
     "n": 6
    },
    {
     "accion": "Aprendizaje basado en huertos",
     "n": 6
    },
    {
     "accion": "Talleres de huertos urbanos",
     "n": 5
    },
    {
     "accion": "Fotografía de terreno con drone",
     "n": 3
    },
    {
     "accion": "Talleres de compostaje",
     "n": 3
    },
    {
     "accion": "Talleres de agroecología urbana",
     "n": 3
    },
    {
     "accion": "Taller de cultura regenerativa",
     "n": 2
    },
    {
     "accion": "Intercambio de plantas",
     "n": 2
    },
    {
     "accion": "Registro audiovisual del espacio y sus actividades",
     "n": 1
    },
    {
     "accion": "Redes de economía solidaria",
     "n": 1
    },
    {
     "accion": "Jornadas educativas para infancias",
     "n": 1
    },
    {
     "accion": "Material educativo e infografías",
     "n": 1
    }
   ],
   "casos": [
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Fotografía de terreno con drone",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Redes de economía solidaria",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Registro audiovisual del espacio y sus actividades",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Taller de cultura regenerativa",
     "publico": true
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Capacitación comunitaria en manejo de huerta, compostera y plantas medicinales",
     "publico": false
    },
    {
     "espacio": "Hogar en Maipú",
     "comuna": "Maipú",
     "accion": "Fotografía de terreno con drone",
     "publico": false
    },
    {
     "espacio": "Hogar en Santo Domingo",
     "comuna": "Santo Domingo",
     "accion": "Aprendizaje basado en huertos",
     "publico": false
    },
    {
     "espacio": "Hogar en Santo Domingo",
     "comuna": "Santo Domingo",
     "accion": "Capacitación comunitaria en manejo de huerta, compostera y plantas medicinales",
     "publico": false
    }
   ],
   "acciones": [
    {
     "a": "Aprendizaje basado en huertos",
     "o": 5,
     "p": 13,
     "i": 6,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en La Reina",
      "Hogar en Providencia",
      "Hogar en San Miguel",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Capacitación comunitaria en manejo de huerta, compostera y plantas medicinales",
     "o": 2,
     "p": 6,
     "i": 6,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en San Miguel",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Talleres de huertos urbanos",
     "o": 4,
     "p": 11,
     "i": 5,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en Algarrobo",
      "Hogar en La Reina",
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Talleres de agroecología urbana",
     "o": 2,
     "p": 10,
     "i": 3,
     "esp": [
      "Hogar en Algarrobo",
      "Hogar en La Reina",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Talleres de compostaje",
     "o": 4,
     "p": 8,
     "i": 3,
     "esp": [
      "Hogar en Algarrobo",
      "Hogar en Providencia",
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Fotografía de terreno con drone",
     "o": 0,
     "p": 5,
     "i": 3,
     "esp": [
      "Aucca",
      "Hogar en La Reina",
      "Hogar en Maipú"
     ]
    },
    {
     "a": "Intercambio de plantas",
     "o": 4,
     "p": 8,
     "i": 2,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Taller de cultura regenerativa",
     "o": 0,
     "p": 6,
     "i": 2,
     "esp": [
      "Aucca",
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Redes de huertos urbanos",
     "o": 1,
     "p": 13,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Practicar agroecología",
     "o": 2,
     "p": 9,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Cursos de diseño regenerativo",
     "o": 1,
     "p": 7,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Participar en talleres de regeneración",
     "o": 2,
     "p": 5,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Redes de economía solidaria",
     "o": 1,
     "p": 5,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Programas de mentoría en agroecología",
     "o": 1,
     "p": 3,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Jornadas educativas para infancias",
     "o": 2,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Material educativo e infografías",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Registro audiovisual del espacio y sus actividades",
     "o": 0,
     "p": 0,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Redes de semillas",
     "o": 1,
     "p": 9,
     "i": 0,
     "esp": []
    },
    {
     "a": "Practicar meditación",
     "o": 1,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Redes de consumo local",
     "o": 1,
     "p": 7,
     "i": 0,
     "esp": []
    },
    {
     "a": "Estudiar sobre regeneración",
     "o": 1,
     "p": 6,
     "i": 0,
     "esp": []
    },
    {
     "a": "Intercambio de plantas con la Red de Agroecología",
     "o": 1,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Intercambio de saberes tradicionales",
     "o": 2,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Practicar tai chi",
     "o": 2,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Programas de voluntariado ambiental",
     "o": 0,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Arte con materiales reciclados",
     "o": 4,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Mingas comunitarias",
     "o": 4,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Programas educativos en jardines escolares",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Ferias de agricultura urbana",
     "o": 0,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Actividades artísticas comunitarias en el territorio",
     "o": 5,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Practicar yoga",
     "o": 3,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Jornadas de limpieza del territorio",
     "o": 2,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Murales ecológicos",
     "o": 2,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Festivales de semillas",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bibliotecas ecológicas",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cine Social",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Murales con temáticas medioambientales",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Nadar en el mar",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Música comunitaria",
     "o": 3,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Teatro ambiental",
     "o": 2,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bordado, Telas, Alfombras",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cine ambiental comunitario",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Estudios de Ayurveda",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Talleres permanentes de educación en salud y bienestar",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    }
   ]
  },
  {
   "i": 4,
   "nombre": "Bienestar Físico y Espiritual",
   "subtitulo": "medicina complementaria e integral, yoga, tai chi y otras disciplinas del cuerpo, la mente y el espíritu",
   "ini": 3.58,
   "act": 4.98,
   "pot": 7.47,
   "acc_impl": 31,
   "espacios_total": 19,
   "espacios_obs": 14,
   "espacios_pot": 19,
   "espacios_impl": 10,
   "acciones_obs": 76,
   "acciones_pot": 123,
   "acciones_impl": 31,
   "top_obs": [
    {
     "accion": "Cocina con alimentos de temporada",
     "n": 6
    },
    {
     "accion": "Juegos al aire libre y jardinería como ejercicio",
     "n": 6
    },
    {
     "accion": "Jardinería terapéutica",
     "n": 5
    }
   ],
   "top_pot": [
    {
     "accion": "Cultivo de plantas medicinales",
     "n": 14
    },
    {
     "accion": "Dietas agroecológicas",
     "n": 11
    },
    {
     "accion": "Cocinar con hierbas frescas del huerto",
     "n": 9
    }
   ],
   "impl": [
    {
     "accion": "Botiquín de plantas medicinales del hogar",
     "n": 5
    },
    {
     "accion": "Cocinar con hierbas frescas del huerto",
     "n": 5
    },
    {
     "accion": "Cultivo de plantas medicinales",
     "n": 4
    },
    {
     "accion": "Jardinería terapéutica",
     "n": 3
    },
    {
     "accion": "Meditación en huertos",
     "n": 2
    },
    {
     "accion": "Reducir ultraprocesados",
     "n": 2
    },
    {
     "accion": "Una persona no come carne y la otra come poca carne",
     "n": 2
    },
    {
     "accion": "Espacios de contemplación",
     "n": 2
    },
    {
     "accion": "Juegos al aire libre y jardinería como ejercicio",
     "n": 2
    },
    {
     "accion": "Tiempo sin pantallas",
     "n": 1
    },
    {
     "accion": "Preparación de infusiones",
     "n": 1
    },
    {
     "accion": "Rutina de contacto diario con la naturaleza",
     "n": 1
    }
   ],
   "casos": [
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Botiquín de plantas medicinales del hogar",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Cocinar con hierbas frescas del huerto",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Cultivo de plantas medicinales",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Jardinería terapéutica",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Meditación en huertos",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Preparación de infusiones",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Tiempo sin pantallas",
     "publico": false
    },
    {
     "espacio": "Hogar en Maipú",
     "comuna": "Maipú",
     "accion": "Cultivo de plantas medicinales",
     "publico": false
    }
   ],
   "acciones": [
    {
     "a": "Cocinar con hierbas frescas del huerto",
     "o": 2,
     "p": 9,
     "i": 5,
     "esp": [
      "Edificio Nova",
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en Santo Domingo",
      "Lavaseco Florencia"
     ]
    },
    {
     "a": "Botiquín de plantas medicinales del hogar",
     "o": 1,
     "p": 6,
     "i": 5,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Cultivo de plantas medicinales",
     "o": 3,
     "p": 14,
     "i": 4,
     "esp": [
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Maipú",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Jardinería terapéutica",
     "o": 5,
     "p": 8,
     "i": 3,
     "esp": [
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Lavaseco Florencia"
     ]
    },
    {
     "a": "Espacios de contemplación",
     "o": 2,
     "p": 9,
     "i": 2,
     "esp": [
      "Hogar en Algarrobo",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Meditación en huertos",
     "o": 2,
     "p": 8,
     "i": 2,
     "esp": [
      "Hogar en Algarrobo",
      "Hogar en Las Condes"
     ]
    },
    {
     "a": "Reducir ultraprocesados",
     "o": 2,
     "p": 3,
     "i": 2,
     "esp": [
      "Hogar en Providencia",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Juegos al aire libre y jardinería como ejercicio",
     "o": 6,
     "p": 2,
     "i": 2,
     "esp": [
      "Hogar en La Reina",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Una persona no come carne y la otra come poca carne",
     "o": 2,
     "p": 2,
     "i": 2,
     "esp": [
      "Hogar en Providencia",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Espacios de cuidado colectivo",
     "o": 1,
     "p": 5,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Preparación de infusiones",
     "o": 3,
     "p": 3,
     "i": 1,
     "esp": [
      "Hogar en Las Condes"
     ]
    },
    {
     "a": "Tiempo sin pantallas",
     "o": 2,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Las Condes"
     ]
    },
    {
     "a": "Rutina de contacto diario con la naturaleza",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Dietas agroecológicas",
     "o": 0,
     "p": 11,
     "i": 0,
     "esp": []
    },
    {
     "a": "Consumo de alimentos locales",
     "o": 3,
     "p": 8,
     "i": 0,
     "esp": []
    },
    {
     "a": "Grupos de apoyo comunitario",
     "o": 4,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Caminatas ecológicas",
     "o": 1,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Redes de cuidado mutuo",
     "o": 4,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cocina saludable comunitaria",
     "o": 0,
     "p": 4,
     "i": 0,
     "esp": []
    },
    {
     "a": "Alimentación basada en plantas",
     "o": 5,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Deporte",
     "o": 4,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Yoga comunitario",
     "o": 2,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Tai chi en parques",
     "o": 2,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bicicleteadas comunitarias",
     "o": 0,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Acompañamiento a personas mayores",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Baños de bosque urbanos",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cocina con alimentos de temporada",
     "o": 6,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Apoyo al bienestar espiritual y emocional",
     "o": 2,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Círculos de conversación",
     "o": 2,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Jabones y aceites medicinales caseros",
     "o": 2,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "A veces salimos a trotar, aprox una vez a la semana",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Atención de salud familiar comunitaria",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Preparación de pomadas",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Preparación de tinturas",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "patin en el parque ohiggins",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    }
   ]
  },
  {
   "i": 5,
   "nombre": "Economía y Finanzas",
   "subtitulo": "mercados locales de agricultores, agricultura sostenida por la comunidad, comercio justo y redes de trabajo voluntario en granjas orgánicas",
   "ini": 4.0,
   "act": 5.26,
   "pot": 7.47,
   "acc_impl": 37,
   "espacios_total": 19,
   "espacios_obs": 17,
   "espacios_pot": 18,
   "espacios_impl": 10,
   "acciones_obs": 95,
   "acciones_pot": 120,
   "acciones_impl": 37,
   "top_obs": [
    {
     "accion": "Evitar envases innecesarios",
     "n": 10
    },
    {
     "accion": "Compran en la feria",
     "n": 9
    },
    {
     "accion": "Compartir herramientas",
     "n": 8
    }
   ],
   "top_pot": [
    {
     "accion": "Mercados agroecológicos",
     "n": 10
    },
    {
     "accion": "Autoproducción de insumos (compost, semillas)",
     "n": 8
    },
    {
     "accion": "Evitar plásticos de un solo uso",
     "n": 7
    }
   ],
   "impl": [
    {
     "accion": "Autoproducción de insumos (compost, semillas)",
     "n": 7
    },
    {
     "accion": "Mercados agroecológicos",
     "n": 5
    },
    {
     "accion": "Comprar colectivamente",
     "n": 3
    },
    {
     "accion": "Reducción de consumo",
     "n": 3
    },
    {
     "accion": "Registro de gastos y ahorros",
     "n": 2
    },
    {
     "accion": "Producción de alimentos locales",
     "n": 2
    },
    {
     "accion": "Evitar plásticos de un solo uso",
     "n": 2
    },
    {
     "accion": "Redes de intercambio de servicios",
     "n": 1
    },
    {
     "accion": "Cooperativas de producción",
     "n": 1
    },
    {
     "accion": "Ferias de intercambio",
     "n": 1
    },
    {
     "accion": "Compras colectivas de alimentos",
     "n": 1
    }
   ],
   "casos": [
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Cooperativas de producción",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Redes de intercambio de servicios",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Registro de gastos y ahorros",
     "publico": true
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Autoproducción de insumos (compost, semillas)",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Comprar colectivamente",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Mercados agroecológicos",
     "publico": false
    },
    {
     "espacio": "Hogar en Las Condes",
     "comuna": "Las Condes",
     "accion": "Reducción de consumo",
     "publico": false
    },
    {
     "espacio": "Lavaseco Florencia",
     "comuna": "Providencia",
     "accion": "Autoproducción de insumos (compost, semillas)",
     "publico": true
    }
   ],
   "acciones": [
    {
     "a": "Autoproducción de insumos (compost, semillas)",
     "o": 2,
     "p": 8,
     "i": 7,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en San Miguel",
      "Hogar en Santo Domingo",
      "Lavaseco Florencia"
     ]
    },
    {
     "a": "Mercados agroecológicos",
     "o": 2,
     "p": 10,
     "i": 5,
     "esp": [
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en San Miguel",
      "Hogar en Santo Domingo",
      "Rende Bú Café"
     ]
    },
    {
     "a": "Reducción de consumo",
     "o": 4,
     "p": 6,
     "i": 3,
     "esp": [
      "Hogar en Las Condes",
      "Hogar en San Miguel",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Comprar colectivamente",
     "o": 3,
     "p": 5,
     "i": 3,
     "esp": [
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Evitar plásticos de un solo uso",
     "o": 7,
     "p": 7,
     "i": 2,
     "esp": [
      "Hogar en Algarrobo",
      "Hogar en La Reina"
     ]
    },
    {
     "a": "Producción de alimentos locales",
     "o": 2,
     "p": 2,
     "i": 2,
     "esp": [
      "Hogar en Providencia",
      "Rende Bú Café"
     ]
    },
    {
     "a": "Registro de gastos y ahorros",
     "o": 0,
     "p": 2,
     "i": 2,
     "esp": [
      "Aucca",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Compras colectivas de alimentos",
     "o": 4,
     "p": 7,
     "i": 1,
     "esp": [
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Reutilización de materiales",
     "o": 5,
     "p": 6,
     "i": 1,
     "esp": [
      "Rende Bú Café"
     ]
    },
    {
     "a": "Redes de intercambio de servicios",
     "o": 1,
     "p": 5,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Ferias de intercambio",
     "o": 1,
     "p": 4,
     "i": 1,
     "esp": [
      "Hogar en San Miguel"
     ]
    },
    {
     "a": "Venta de plantas y almácigos",
     "o": 1,
     "p": 3,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Cooperativas de producción",
     "o": 0,
     "p": 3,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Consultoría regenerativa",
     "o": 1,
     "p": 2,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Educación ambiental",
     "o": 1,
     "p": 2,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Compra de insumos colectiva",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Diseño de huertos urbanos",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Viveros urbanos",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Comprar a granel",
     "o": 6,
     "p": 6,
     "i": 0,
     "esp": []
    },
    {
     "a": "Compras a productores locales",
     "o": 2,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Bancos de tiempo",
     "o": 0,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Evitar envases innecesarios",
     "o": 10,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Ahorro entre amistades (polla)",
     "o": 3,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cooperativas de consumo",
     "o": 0,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Plataformas de trueque",
     "o": 0,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Reparación de objetos",
     "o": 5,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Comprar productos locales",
     "o": 4,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Agricultura apoyada por la comunidad (CSA)",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Compran en la feria",
     "o": 9,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Compartir herramientas",
     "o": 8,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Canastas comunitarias",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Canastas de productos del huerto",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Microemprendimiento de conservas y productos procesados",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cooperativas de vivienda",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Monedas locales",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Intercambio de excedentes entre vecinos",
     "o": 3,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Fondo común y ahorro colectivo del espacio",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Postulación a fondos y subsidios",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Venta de excedentes de cosecha",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    }
   ]
  },
  {
   "i": 6,
   "nombre": "Tenencia de la Tierra y Gobierno Comunitario",
   "subtitulo": "cooperativas, toma de decisiones por consenso, compartir viviendas, ecoaldeas y derechos de uso tradicionales",
   "ini": 2.11,
   "act": 3.62,
   "pot": 6.32,
   "acc_impl": 35,
   "espacios_total": 19,
   "espacios_obs": 11,
   "espacios_pot": 16,
   "espacios_impl": 11,
   "acciones_obs": 40,
   "acciones_pot": 99,
   "acciones_impl": 35,
   "top_obs": [
    {
     "accion": "Conectar con vecinos",
     "n": 9
    },
    {
     "accion": "Participar en organizaciones locales",
     "n": 4
    },
    {
     "accion": "Organizar actividades de barrio",
     "n": 3
    }
   ],
   "top_pot": [
    {
     "accion": "Redes de agroecología urbana",
     "n": 12
    },
    {
     "accion": "Organizar actividades de barrio",
     "n": 7
    },
    {
     "accion": "Conectar con vecinos",
     "n": 7
    }
   ],
   "impl": [
    {
     "accion": "Redes de agroecología urbana",
     "n": 7
    },
    {
     "accion": "Co-definir visión conjunta de propósito del grupo",
     "n": 3
    },
    {
     "accion": "Sistema de monitoreo, evaluación y aprendizaje (MEL)",
     "n": 3
    },
    {
     "accion": "Registro de la historia y memoria del lugar",
     "n": 2
    },
    {
     "accion": "Definir programa de trabajo colectivo entre miembros del grupo humano",
     "n": 2
    },
    {
     "accion": "Mesas ambientales locales",
     "n": 2
    },
    {
     "accion": "Plan de mantención compartida",
     "n": 2
    },
    {
     "accion": "Conectar con vecinos",
     "n": 2
    },
    {
     "accion": "Recuperación de sitios eriazos",
     "n": 2
    },
    {
     "accion": "Creación de huertos comunitarios",
     "n": 2
    },
    {
     "accion": "Reuniones periódicas de seguimiento",
     "n": 1
    },
    {
     "accion": "Roles y turnos de cuidado del espacio",
     "n": 1
    }
   ],
   "casos": [
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Co-definir visión conjunta de propósito del grupo",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Definir programa de trabajo colectivo entre miembros del grupo humano",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Mesas ambientales locales",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Plan de mantención compartida",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Registro de la historia y memoria del lugar",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Reuniones periódicas de seguimiento",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Roles y turnos de cuidado del espacio",
     "publico": true
    },
    {
     "espacio": "Aucca",
     "comuna": "Talagante",
     "accion": "Sistema de monitoreo, evaluación y aprendizaje (MEL)",
     "publico": true
    }
   ],
   "acciones": [
    {
     "a": "Redes de agroecología urbana",
     "o": 2,
     "p": 12,
     "i": 7,
     "esp": [
      "CECOSF Villa Olimpica",
      "Hogar en Algarrobo",
      "Hogar en La Reina",
      "Hogar en Las Condes",
      "Hogar en Providencia",
      "Hogar en San Miguel",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Co-definir visión conjunta de propósito del grupo",
     "o": 1,
     "p": 5,
     "i": 3,
     "esp": [
      "Aucca",
      "Hogar en Providencia",
      "Hogar en Santo Domingo"
     ]
    },
    {
     "a": "Sistema de monitoreo, evaluación y aprendizaje (MEL)",
     "o": 0,
     "p": 3,
     "i": 3,
     "esp": [
      "Aucca",
      "CECOSF Villa Olimpica",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Conectar con vecinos",
     "o": 9,
     "p": 7,
     "i": 2,
     "esp": [
      "Hogar en Providencia",
      "Lavaseco Florencia"
     ]
    },
    {
     "a": "Creación de huertos comunitarios",
     "o": 1,
     "p": 7,
     "i": 2,
     "esp": [
      "CECOSF Villa Olimpica",
      "Edificio Nova"
     ]
    },
    {
     "a": "Mesas ambientales locales",
     "o": 0,
     "p": 5,
     "i": 2,
     "esp": [
      "Aucca",
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Recuperación de sitios eriazos",
     "o": 1,
     "p": 4,
     "i": 2,
     "esp": [
      "Lavaseco Florencia",
      "Rende Bú Café"
     ]
    },
    {
     "a": "Definir programa de trabajo colectivo entre miembros del grupo humano",
     "o": 0,
     "p": 3,
     "i": 2,
     "esp": [
      "Aucca",
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Plan de mantención compartida",
     "o": 0,
     "p": 3,
     "i": 2,
     "esp": [
      "Aucca",
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Registro de la historia y memoria del lugar",
     "o": 0,
     "p": 2,
     "i": 2,
     "esp": [
      "Aucca",
      "Hogar en Providencia"
     ]
    },
    {
     "a": "Organizar actividades de barrio",
     "o": 3,
     "p": 7,
     "i": 1,
     "esp": [
      "Lavaseco Florencia"
     ]
    },
    {
     "a": "Participar en organizaciones locales",
     "o": 4,
     "p": 5,
     "i": 1,
     "esp": [
      "Hogar en Algarrobo"
     ]
    },
    {
     "a": "Alianza con municipalidad o junta de vecinos",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Participación en planificación urbana",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Toma de decisiones por consenso",
     "o": 1,
     "p": 1,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Acuerdos de convivencia del espacio",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "CECOSF Villa Olimpica"
     ]
    },
    {
     "a": "Reuniones periódicas de seguimiento",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Roles y turnos de cuidado del espacio",
     "o": 0,
     "p": 1,
     "i": 1,
     "esp": [
      "Aucca"
     ]
    },
    {
     "a": "Defensa de áreas verdes",
     "o": 2,
     "p": 6,
     "i": 0,
     "esp": []
    },
    {
     "a": "Asambleas barriales",
     "o": 2,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Participar en huertos comunitarios",
     "o": 1,
     "p": 5,
     "i": 0,
     "esp": []
    },
    {
     "a": "Redes de resiliencia comunitaria",
     "o": 1,
     "p": 3,
     "i": 0,
     "esp": []
    },
    {
     "a": "Jardines comunitarios",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Redes de transición urbana",
     "o": 1,
     "p": 2,
     "i": 0,
     "esp": []
    },
    {
     "a": "Consejos comunitarios",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Intercambio de compost y guano con el vecino",
     "o": 1,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Comunidades intencionales urbanas",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Parques comestibles urbanos",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 2, 'accion': 'Co-definir visión conjunta de propósito del grupo', 'descripcion': 'Organizarse entre todas las personas que componen el grupo humano para co-definir la visión común que les une respecto del espacio'}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "{'peso': 3, 'accion': 'Definir programa de trabajo colectivo entre miembros del grupo humano', 'descripcion': 'Definir reuniones y encuentros para avanzar en los proyectos comunes, para coordinar visiones, definir expectativas y permitir que las visiones colectivas se fortalezcan para el bienestar general de las personas y la biodiversidad en el lugar'}",
     "o": 0,
     "p": 1,
     "i": 0,
     "esp": []
    },
    {
     "a": "Acuerdos de uso y subdivisión del terreno compartido",
     "o": 2,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Cooperativas de vivienda",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Mediación y resolución de conflictos",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    },
    {
     "a": "Postulación a fondos concursables comunitarios",
     "o": 1,
     "p": 0,
     "i": 0,
     "esp": []
    }
   ]
  }
 ],
 "flor": {
  "n": 19,
  "erp": 3.0,
  "aimp": 4.5,
  "hrp": 7.3
 },
 "tipos_accion": {
  "distintos": 54,
  "posibles": 71,
  "acciones": 256,
  "promedio_por_espacio": 8.3,
  "por_petalo": [
   {
    "i": 0,
    "nombre": "Manejo de la Tierra y la Naturaleza",
    "acciones": 77,
    "distintos": 16,
    "posibles": 21,
    "lista": [
     {
      "tipo": "Camas y espacios de cultivo en el suelo",
      "espacios": 10,
      "acciones": 14
     },
     {
      "tipo": "Semillas: guardado e intercambio",
      "espacios": 8,
      "acciones": 14
     },
     {
      "tipo": "Viveros y propagación de plantas",
      "espacios": 6,
      "acciones": 11
     },
     {
      "tipo": "Flores y plantas ornamentales",
      "espacios": 5,
      "acciones": 6
     },
     {
      "tipo": "Orden, mantención y señalética del espacio",
      "espacios": 5,
      "acciones": 5
     },
     {
      "tipo": "Compostaje",
      "espacios": 4,
      "acciones": 4
     },
     {
      "tipo": "Huertos en macetas y contenedores",
      "espacios": 4,
      "acciones": 4
     },
     {
      "tipo": "Jardines para polinizadores y fauna",
      "espacios": 3,
      "acciones": 3
     },
     {
      "tipo": "Lombricultura (vermicompostaje)",
      "espacios": 3,
      "acciones": 3
     },
     {
      "tipo": "Árboles frutales y bosques comestibles",
      "espacios": 3,
      "acciones": 3
     },
     {
      "tipo": "Jardines medicinales y aromáticos",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Restauración de ecosistemas y especies nativas",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Riego y reutilización de agua",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Suelo vivo y bioinsumos",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Captación y almacenamiento de agua de lluvia",
      "espacios": 1,
      "acciones": 1
     },
     {
      "tipo": "Huertos en balcones, azoteas y muros",
      "espacios": 1,
      "acciones": 1
     }
    ]
   },
   {
    "i": 1,
    "nombre": "Ambientes Construidos",
    "acciones": 14,
    "distintos": 4,
    "posibles": 9,
    "lista": [
     {
      "tipo": "Obras y mejoras del terreno",
      "espacios": 5,
      "acciones": 6
     },
     {
      "tipo": "Muros, techos y jardines verticales",
      "espacios": 3,
      "acciones": 6
     },
     {
      "tipo": "Construcción con materiales reutilizados",
      "espacios": 1,
      "acciones": 1
     },
     {
      "tipo": "Plantas para sombra y fachadas",
      "espacios": 1,
      "acciones": 1
     }
    ]
   },
   {
    "i": 2,
    "nombre": "Herramientas y Tecnología",
    "acciones": 18,
    "distintos": 7,
    "posibles": 10,
    "lista": [
     {
      "tipo": "Reciclaje",
      "espacios": 5,
      "acciones": 5
     },
     {
      "tipo": "Riego automatizado, sensores y herramientas digitales",
      "espacios": 4,
      "acciones": 4
     },
     {
      "tipo": "Energía solar y renovable",
      "espacios": 2,
      "acciones": 5
     },
     {
      "tipo": "Agua: filtros, almacenamiento y captación",
      "espacios": 1,
      "acciones": 1
     },
     {
      "tipo": "Ahorro de energía en el hogar",
      "espacios": 1,
      "acciones": 1
     },
     {
      "tipo": "Conservación y procesamiento de alimentos",
      "espacios": 1,
      "acciones": 1
     },
     {
      "tipo": "Herramientas manuales y uso compartido",
      "espacios": 1,
      "acciones": 1
     }
    ]
   },
   {
    "i": 3,
    "nombre": "Educación y Cultura",
    "acciones": 44,
    "distintos": 8,
    "posibles": 11,
    "lista": [
     {
      "tipo": "Talleres de huertos, compostaje y agroecología",
      "espacios": 8,
      "acciones": 17
     },
     {
      "tipo": "Educación práctica en huertos y escuelas",
      "espacios": 6,
      "acciones": 7
     },
     {
      "tipo": "Registro audiovisual y documentación",
      "espacios": 5,
      "acciones": 9
     },
     {
      "tipo": "Cursos, saberes y jornadas educativas",
      "espacios": 2,
      "acciones": 3
     },
     {
      "tipo": "Cine, bibliotecas y cultura regenerativa",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Ferias, festivales e intercambio de plantas",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Redes de huertos, semillas y consumo",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Estudio y talleres de regeneración",
      "espacios": 1,
      "acciones": 2
     }
    ]
   },
   {
    "i": 4,
    "nombre": "Bienestar Físico y Espiritual",
    "acciones": 31,
    "distintos": 5,
    "posibles": 5,
    "lista": [
     {
      "tipo": "Plantas medicinales y preparados",
      "espacios": 6,
      "acciones": 10
     },
     {
      "tipo": "Alimentación saludable",
      "espacios": 5,
      "acciones": 9
     },
     {
      "tipo": "Bienestar mental y contemplación",
      "espacios": 5,
      "acciones": 9
     },
     {
      "tipo": "Actividad física y deporte",
      "espacios": 2,
      "acciones": 2
     },
     {
      "tipo": "Cuidado y apoyo comunitario",
      "espacios": 1,
      "acciones": 1
     }
    ]
   },
   {
    "i": 5,
    "nombre": "Economía y Finanzas",
    "acciones": 37,
    "distintos": 8,
    "posibles": 8,
    "lista": [
     {
      "tipo": "Consumo consciente y reducción de residuos",
      "espacios": 9,
      "acciones": 13
     },
     {
      "tipo": "Mercados, ferias y canastas",
      "espacios": 5,
      "acciones": 6
     },
     {
      "tipo": "Compras locales y colectivas",
      "espacios": 4,
      "acciones": 5
     },
     {
      "tipo": "Emprendimientos regenerativos",
      "espacios": 2,
      "acciones": 6
     },
     {
      "tipo": "Cooperativas y bancos de tiempo",
      "espacios": 1,
      "acciones": 1
     },
     {
      "tipo": "Monedas, trueque y ahorro colectivo",
      "espacios": 1,
      "acciones": 1
     },
     {
      "tipo": "Venta de productos del huerto",
      "espacios": 1,
      "acciones": 1
     }
    ]
   },
   {
    "i": 6,
    "nombre": "Tenencia de la Tierra y Gobierno Comunitario",
    "acciones": 35,
    "distintos": 6,
    "posibles": 7,
    "lista": [
     {
      "tipo": "Redes territoriales",
      "espacios": 7,
      "acciones": 7
     },
     {
      "tipo": "Gestión de espacios comunitarios",
      "espacios": 6,
      "acciones": 8
     },
     {
      "tipo": "Organización y planificación colectiva",
      "espacios": 4,
      "acciones": 11
     },
     {
      "tipo": "Vida comunitaria y vecinos",
      "espacios": 3,
      "acciones": 4
     },
     {
      "tipo": "Monitoreo, evaluación y aprendizaje (MEL)",
      "espacios": 3,
      "acciones": 3
     },
     {
      "tipo": "Participación ciudadana y defensa del territorio",
      "espacios": 1,
      "acciones": 2
     }
    ]
   }
  ]
 },
 "lista_espacios": [
  {
   "nombre": "Huerto Observatorio al Sur",
   "publico": true,
   "comuna": "La Pintana",
   "region": "Región Metropolitana",
   "tipo": "Huerto comunitario",
   "lat": -33.564526,
   "lon": -70.643425,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": false,
   "estado": "servicio",
   "servicio": "Servicio de drone y registro audiovisual",
   "personas": 7,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 2,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Aucca",
   "publico": true,
   "comuna": "Talagante",
   "region": "Región Metropolitana",
   "tipo": "Centro comunitario",
   "lat": -33.68427425294481,
   "lon": -70.95047790538419,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 9,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 186.6,
   "acciones": 20,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Las Condes",
   "publico": false,
   "comuna": "Las Condes",
   "region": "Región Metropolitana",
   "tipo": "Casa con patio/jardín",
   "lat": -33.42,
   "lon": -70.57,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 3,
   "nota": "",
   "cultivo_nuevo_m2": 2.65,
   "cultivo_base_m2": 0.0,
   "acciones": 21,
   "compost_l": 0.0,
   "agua_l": 180.0,
   "ruta_m2": 0.0,
   "arboles": 1
  },
  {
   "nombre": "Hogar en Maipú",
   "publico": false,
   "comuna": "Maipú",
   "region": "Región Metropolitana",
   "tipo": "Casa con patio/jardín",
   "lat": -33.53,
   "lon": -70.76,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 3,
   "nota": "",
   "cultivo_nuevo_m2": 3.99,
   "cultivo_base_m2": 5.0,
   "acciones": 10,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Lavaseco Florencia",
   "publico": true,
   "comuna": "Providencia",
   "region": "Región Metropolitana",
   "tipo": "Organización o institución",
   "lat": -33.440582,
   "lon": -70.591927,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 5,
   "nota": "",
   "cultivo_nuevo_m2": 2.4,
   "cultivo_base_m2": 0.0,
   "acciones": 8,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Santo Domingo",
   "publico": false,
   "comuna": "Santo Domingo",
   "region": "Región de Valparaíso",
   "tipo": "Casa con patio/jardín",
   "lat": -33.79,
   "lon": -71.68,
   "cuenca": "Costeras entre Maipo y Rapel",
   "subcuenca": "Estero Yali",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 12,
   "nota": "",
   "cultivo_nuevo_m2": 2.0,
   "cultivo_base_m2": 0.0,
   "acciones": 20,
   "compost_l": 1000.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 1
  },
  {
   "nombre": "Hogar en San Miguel",
   "publico": false,
   "comuna": "San Miguel",
   "region": "Región Metropolitana",
   "tipo": "Departamento con terraza",
   "lat": -33.51,
   "lon": -70.66,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 2,
   "nota": "",
   "cultivo_nuevo_m2": 0.25,
   "cultivo_base_m2": 0.07,
   "acciones": 19,
   "compost_l": 60.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en La Reina",
   "publico": false,
   "comuna": "La Reina",
   "region": "Región Metropolitana",
   "tipo": "Casa con patio/jardín",
   "lat": -33.44,
   "lon": -70.57,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 3,
   "nota": "",
   "cultivo_nuevo_m2": 2.19,
   "cultivo_base_m2": 0.0,
   "acciones": 9,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Valparaíso",
   "publico": false,
   "comuna": "Valparaíso",
   "region": "Región de Valparaíso",
   "tipo": "Casa con patio/jardín",
   "lat": -33.06,
   "lon": -71.57,
   "cuenca": "Costeras entre Aconcagua y Maipo",
   "subcuenca": "Lago Peñuelas",
   "implementa": false,
   "estado": "diagnostico",
   "servicio": "",
   "personas": 1,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 0,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Rende Bú Café",
   "publico": true,
   "comuna": "Providencia",
   "region": "Región Metropolitana",
   "tipo": "Organización o institución",
   "lat": -33.440582,
   "lon": -70.591927,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 7,
   "nota": "",
   "cultivo_nuevo_m2": 2.4,
   "cultivo_base_m2": 0.0,
   "acciones": 7,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Algarrobo",
   "publico": false,
   "comuna": "Algarrobo",
   "region": "Región de Valparaíso",
   "tipo": "Casa con patio/jardín",
   "lat": -33.32,
   "lon": -71.65,
   "cuenca": "Costeras entre Aconcagua y Maipo",
   "subcuenca": "E. Casablanca y E. San Jeronimo (Incl.)",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 1,
   "nota": "",
   "cultivo_nuevo_m2": 0.51,
   "cultivo_base_m2": 0.0,
   "acciones": 20,
   "compost_l": 2000.0,
   "agua_l": 0.0,
   "ruta_m2": 237.9,
   "arboles": 0
  },
  {
   "nombre": "CECOSF Villa Olimpica",
   "publico": true,
   "comuna": "Ñuñoa",
   "region": "Región Metropolitana",
   "tipo": "Centro comunitario",
   "lat": -33.46389926571224,
   "lon": -70.62075610539874,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 20,
   "nota": "",
   "cultivo_nuevo_m2": 10.2,
   "cultivo_base_m2": 0.0,
   "acciones": 31,
   "compost_l": 1360.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Las Condes",
   "publico": false,
   "comuna": "Las Condes",
   "region": "Región Metropolitana",
   "tipo": "Casa con patio/jardín",
   "lat": -33.42,
   "lon": -70.57,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": false,
   "estado": "diagnostico",
   "servicio": "",
   "personas": 3,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 0,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Liceo Experimental Manuel de Salas",
   "publico": true,
   "comuna": "Ñuñoa",
   "region": "Región Metropolitana",
   "tipo": "Escuela / jardín infantil",
   "lat": -33.4540994,
   "lon": -70.5911306,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": false,
   "estado": "diagnostico",
   "servicio": "",
   "personas": 25,
   "nota": "25 personas: quienes recibieron el diseño y las orientaciones. El resto de la escuela se sumará cuando exista implementación.",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 0,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en La Reina",
   "publico": false,
   "comuna": "La Reina",
   "region": "Región Metropolitana",
   "tipo": "Casa con patio/jardín",
   "lat": -33.44,
   "lon": -70.57,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 5,
   "nota": "",
   "cultivo_nuevo_m2": 2.4,
   "cultivo_base_m2": 0.0,
   "acciones": 6,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Edificio Nova",
   "publico": true,
   "comuna": "Providencia",
   "region": "Región Metropolitana",
   "tipo": "Comunidad / copropiedad",
   "lat": -33.4424744,
   "lon": -70.5906562,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 5,
   "nota": "",
   "cultivo_nuevo_m2": 3.0,
   "cultivo_base_m2": 0.0,
   "acciones": 4,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Providencia",
   "publico": false,
   "comuna": "Providencia",
   "region": "Región Metropolitana",
   "tipo": "Departamento con terraza",
   "lat": -33.44,
   "lon": -70.59,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 2,
   "nota": "",
   "cultivo_nuevo_m2": 2.12,
   "cultivo_base_m2": 0.0,
   "acciones": 53,
   "compost_l": 110.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 4
  },
  {
   "nombre": "Hogar en La Reina",
   "publico": false,
   "comuna": "La Reina",
   "region": "Región Metropolitana",
   "tipo": "Casa con patio/jardín",
   "lat": -33.44,
   "lon": -70.57,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": true,
   "estado": "implementacion",
   "servicio": "",
   "personas": 3,
   "nota": "",
   "cultivo_nuevo_m2": 0.3,
   "cultivo_base_m2": 0.0,
   "acciones": 23,
   "compost_l": 60.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en El Quisco",
   "publico": false,
   "comuna": "El Quisco",
   "region": "Región de Valparaíso",
   "tipo": "Casa con patio/jardín",
   "lat": -33.4,
   "lon": -71.7,
   "cuenca": "Costeras entre Aconcagua y Maipo",
   "subcuenca": "E. del Rosario (Incl.) a R. Maipo",
   "implementa": false,
   "estado": "diagnostico",
   "servicio": "",
   "personas": 1,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 0,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Reñaca",
   "publico": false,
   "comuna": "Reñaca",
   "region": "Región de Valparaíso",
   "tipo": "Ecobarrio / terreno subdividido",
   "lat": -32.96,
   "lon": -71.54,
   "cuenca": "Costeras entre Aconcagua y Maipo",
   "subcuenca": "E. Marga-Marga",
   "implementa": false,
   "estado": "diagnostico",
   "servicio": "",
   "personas": 2,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 0,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Pewmacultores",
   "publico": true,
   "comuna": "Talagante",
   "region": "Región Metropolitana",
   "tipo": "Organización o institución",
   "lat": -33.684417,
   "lon": -70.950789,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": false,
   "estado": "servicio",
   "servicio": "Servicio de drone y registro audiovisual",
   "personas": 3,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 3,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  },
  {
   "nombre": "Hogar en Santiago",
   "publico": false,
   "comuna": "Santiago",
   "region": "Región Metropolitana",
   "tipo": "Terreno urbano en recuperación",
   "lat": -33.41,
   "lon": -70.63,
   "cuenca": "Río Maipo",
   "subcuenca": "Mapocho Bajo",
   "implementa": false,
   "estado": "servicio",
   "servicio": "Acompañamiento en Teoría de Cambio (3 sesiones online)",
   "personas": 7,
   "nota": "",
   "cultivo_nuevo_m2": 0.0,
   "cultivo_base_m2": 0.0,
   "acciones": 0,
   "compost_l": 0.0,
   "agua_l": 0.0,
   "ruta_m2": 0.0,
   "arboles": 0
  }
 ]
};
