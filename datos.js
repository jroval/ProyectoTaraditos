// Datos del equipo que apuntamos a mano: jugadores y, de cada partido, goles y ausentes.
// Goles y asistencias se calculan solos a partir de los partidos.
window.DATOS = {
  equipo: "Proyecto Taraditos",
  liga: "PARDICUP F6 26/27",
  ligaUrl: "https://copafacil.com/pardicupf62627",

  // pos: POR, DEF, MED, DEL
  // alias: cómo se le llama en el resumen de goles de cada partido
  jugadores: [
    // tarjetas: de Copa Fácil (17/11/2026) · partidos jugados: se calculan con los ausentes de cada partido
    { dorsal: 1,  nombre: "Luis Leita",                apodo: "",       alias: ["Leita", "Luis"],         pos: "POR", amarillas: 0, rojas: 0 },
    { dorsal: 33, nombre: "Alejandro Melero",          apodo: "",       alias: ["Melero", "Alejandro"],   pos: "DEF", amarillas: 1, rojas: 0 },
    { dorsal: 41, nombre: "Jaime Fernández",           apodo: "Pollo",  alias: ["Pollo", "Fernandez", "Fernández"],pos: "DEF", amarillas: 1, rojas: 0 },
    { dorsal: 49, nombre: "Jaime Miranda",             apodo: "",       alias: ["Miranda"],               pos: "DEF", amarillas: 0, rojas: 0 },
    { dorsal: 14, nombre: "Diego Camba",               apodo: "Coco",   alias: ["Coco", "Diego", "Camba"],pos: "MED", amarillas: 0, rojas: 1 },
    { dorsal: 8,  nombre: "Anxo Fernández",            apodo: "",       alias: ["Anxo"],                  pos: "MED", amarillas: 1, rojas: 1 },
    { dorsal: 29, nombre: "Asis Cobos",                apodo: "",       alias: ["Asis", "Asís", "Cobos"], pos: "MED", amarillas: 1, rojas: 0 },
    { dorsal: 2,  nombre: "Juan Carlos Santos",        apodo: "JC",     alias: ["JC", "Santos"],          pos: "MED", amarillas: 0, rojas: 0 },
    { dorsal: 9,  nombre: "César Sáenz de Santamaría", apodo: "",       alias: ["César", "Cesar"],        pos: "DEF", amarillas: 0, rojas: 0 },
    { dorsal: 7,  nombre: "Raúl Leita",                apodo: "",       alias: ["Raúl", "Raul"],          pos: "DEL", amarillas: 0, rojas: 0 },
    { dorsal: 10, nombre: "Daniel Boal",               apodo: "Veneno", alias: ["Veneno", "Boal"],        pos: "DEL", amarillas: 0, rojas: 0 },
    { dorsal: 36, nombre: "Jaime Robles",              apodo: "J. Robles",alias: ["Robles", "J. Robles"],                pos: "DEL", amarillas: 0, rojas: 0 }
  ],

  // Lo que apuntamos nosotros de cada partido (el calendario y los resultados vienen solos de Copa Fácil, en liga.js)
  // Clave: "Local - Visitante", tal como sale en la web
  // goles: [goleador, asistente, nota] (asistente puede ir vacío; nota opcional, p. ej. "P" de penalti) · ausentes: quién no jugó (apodo o alias)
  // gl/gv: solo para corregir un marcador mal puesto en Copa Fácil
  // valoraciones: crack (+3 al MVP), dandy (+2), vayaDia y duro (no suman); vacío = aún sin votar
  partidos: {
    "Proyecto Taraditos - RCF Valde": {
      valoraciones: { crack: "Asis", dandy: "César", vayaDia: "JC", duro: "Veneno" },
      ausentes: ["Raúl", "Robles", "Pollo"],
      goles: [
        ["César", "Asis"], ["Veneno", "Asis"], ["JC", "Asis"], ["Miranda", "Asis"],
        ["Asis", "Anxo"], ["César", "Anxo"], ["César", "Anxo"], ["Asis", "César"],
        ["Veneno", "Asis"], ["Veneno", "JC"], ["JC", "Veneno"]
      ]
    },
    "La Pardineta - Proyecto Taraditos": {
      valoraciones: { crack: "JC", dandy: "Coco", vayaDia: "Melero", duro: "Anxo" },
      ausentes: ["Raúl", "Robles", "Pollo", "César"],
      goles: [
        ["Asis", "JC"], ["Asis", "JC"], ["JC", "Asis"], ["JC", "Asis"],
        ["Veneno", "Leita"], ["Coco", "JC"], ["Miranda", "Veneno"]
      ]
    },
    "Proyecto Taraditos - Los Chalaquitos": {
      valoraciones: { crack: "Leita", dandy: "Pollo", vayaDia: "César", duro: "Anxo" },
      ausentes: ["Robles", "JC"],
      goles: [
        ["Raúl", "", "P"], ["Pollo", "Anxo"], ["Veneno", "Anxo"], ["Leita", ""],
        ["Asis", "Melero"], ["César", "Melero"], ["Anxo", ""], ["Asis", ""]
      ]
    },
    "Proyecto Taraditos - Dayser 2.0": {
      gl: 12, // Copa Fácil pone 11: le falta un gol a Miranda
      valoraciones: { crack: "Miranda", dandy: "Pollo", vayaDia: "JC", duro: "Veneno" },
      ausentes: ["Robles", "Coco", "Raúl", "Anxo", "Melero"],
      goles: [
        ["JC", "", "P"], ["Pollo", "Asis"], ["Pollo", "Veneno"], ["Veneno", "Asis"],
        ["Veneno", "Asis"], ["Veneno", "César"], ["Asis", ""], ["Asis", "César"],
        ["César", "Miranda"], ["Miranda", "JC"], ["Miranda", "César"], ["Miranda", "Veneno"]
      ]
    },
    "Real TGT Birras - Proyecto Taraditos": {
      valoraciones: { crack: "Melero", dandy: "Raúl", vayaDia: "Coco", duro: "Melero" },
      ausentes: ["Anxo", "Pollo", "JC"],
      goles: [
        ["Melero", "Veneno"], ["J. Robles", "Raúl"], ["Veneno", "Leita"],
        ["Asis", "Raúl"], ["Asis", "César"], ["Asis", "Veneno"]
      ]
    }
  }
};
