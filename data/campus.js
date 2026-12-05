// ============================================================
//  CAMPUS DATA  —  edit this file to add or change rooms.
//  No other code changes are needed.
//
//  Units are metres. The map: +x is east (right in the aerial
//  photo), +z is south (towards the highway), y is up.
//
//  Anything marked GUESS was estimated from one aerial photo.
//  Replace it with real values when you have floor plans.
// ============================================================

window.CAMPUS = {
  name: "Vivekananda Institute (VIPS-TC)",
  floorHeight: 3.6,           // GUESS: typical floor-to-floor height

  // Positions are measured from the Google Maps satellite view (north up,
  // 1 pixel ~ 0.24 m). Origin (0, 0) is the middle of the central lawn area.
  // Heights and details come from the aerial photo. GUESS = not measurable.
  blocks: [
    {
      id: "A",
      name: "A Block",
      dept: "BJMC (Journalism & Mass Communication)",
      shape: "round",          // ring building, jali band at the top, dome over the middle
      x: -22.6, z: -50.4,      // north-west of the lawn (satellite)
      radius: 21,              // ~42 m across (satellite)
      atrium: 7,               // open middle under the dome (satellite)
      floors: 5,               // 5 rows of windows (aerial photo)
      domeRadius: 7.5,
      glassArc: [235, 290],    // dark glass part of the wall, north side (aerial photo)
      annexAngle: 235,         // low glass annex on the north-west side (GUESS)
      entranceAngle: 90,       // gap in the ring on the south side, facing the walkway (satellite)
      // Room slots: 6 rooms per floor around the ring. slot 0 is at
      // entranceAngle, then every 60 degrees going clockwise seen from above.
      // On the ground floor slot 0 is the entrance hall, so leave it empty.
      slotsPerFloor: 6,
      roomDepth: 8,
      roomWidth: 8.5
    },
    {
      id: "B",
      name: "B Block",
      dept: "Law",
      shape: "arc",            // gently curved slab on the north-east side of the lawn
      x: -49.6, z: 45.5,       // centre of the curve (fitted to the satellite outline)
      innerRadius: 88.6, outerRadius: 106.5,
      startAngle: -57, endAngle: -11,     // -57 = north-west end (near A), -11 = south-east end
      front: "inner",          // the front faces the lawn (south-west)
      floors: 9,               // ground colonnade + 8 floors (aerial photo)
      // Front facade from Oshnik's front photos (Sep 2026 album):
      facade: "bays",          // sandstone bands between pairs of windows, cream walls
      baseFloors: 2,           // double-height glass base with white round columns
      stripWidth: 6.5,         // full-height glass strip in the middle, main entrance below it
      stripAngle: -35,         // where the strip sits along the curve (GUESS: a bit left of centre in the photos)
      endBlank: 4.5,           // plain white wall at each end, no windows
      frontPalms: true,
      // Rooms: side "front" = lawn side, "back" = road side.
      // slot 0 is the north-west end. Front slot 4 on the ground floor is the entrance.
      slotsPerSide: 8,
      roomDepth: 7.5,
      roomWidth: 8.5
    },
    {
      id: "C",
      name: "C Block",
      dept: "Engineering",
      shape: "arc",            // long curved slab on the south side, hugging the lawn
      x: 39.6, z: -0.9,        // centre of the curve (fitted to the satellite outline)
      innerRadius: 56, outerRadius: 76,
      startAngle: 105, endAngle: 173,     // 105 = south-east end, 173 = north-west end by the highway
      front: "outer",          // glass ground floor and plaza face the highway (south-west)
      floors: 10,
      groundFloor: "glass",
      terrace: 7,              // first-floor terrace over the glass podium (aerial photo)
      plaza: 14,
      stripAngle: 123,         // vertical green glass strip
      // Lawn-side front from Oshnik's entrance photo:
      facade: "bays",          // cream walls, sandstone bands between pairs of windows
      baySide: "inner",        // GUESS: the photographed entrance faces the lawn
      bayEntranceAngle: 145,   // GUESS: entrance roughly opposite the middle of the lawn
      baseFloors: 2,           // double-height glass ground floor
      columns: "square",       // square white pillars in the glass
      stripWidth: 0,           // no full-height glass strip on this side
      endBlank: 1.5,
      roofSigns: false,
      canopy: { depth: 6, width: 12, text: ["VIVEKANANDA INSTITUTE OF PROFESSIONAL STUDIES - TECHNICAL CAMPUS", "SCHOOL OF ENGINEERING"] },
      // side "outer" = highway side, "inner" = lawn side.
      // slot 0 is the south-east end, slot 7 the north-west end.
      slotsPerSide: 8,
      roomDepth: 7.5,
      roomWidth: 8.5
    }
  ],

  // ----------------------------------------------------------
  //  GROUNDS. Outlines are lists of [x, z] corner points.
  // ----------------------------------------------------------
  grounds: {
    trees: false,      // all trees and palms hidden for now; set to true to show them again
    plot:  [[-48, -110], [-30, -106], [-14, -86], [100, 18], [100, 60], [60, 95], [-92, 92], [-75, 10]],   // campus land
    lawns: [
      [[-24, -9.6], [-5.6, -16], [11.2, -16], [25.6, -0.8], [33.6, 15.2], [38.4, 29.9], [32, 53.6], [24, 53.6],
       [14.4, 39.2], [3.2, 24.8], [-8, 11.2], [-19.2, 5.6], [-28.8, -4]],                 // central lawn
      [[-60, -40], [-45, -36], [-40, -20], [-48, -16], [-64, -22]]                          // green west of A (GUESS)
    ],
    paved: [
      [[-70, 0], [-44, 0], [-30, 40], [-10, 76], [-30, 86], [-88, 86]]                     // parking and drive between C and the highway
    ],
    roads: [
      { width: 6, points: [[-74, 10], [-46, 6], [-36, -8], [-28, -12]] },                  // gate to the walkway
      { width: 4, points: [[-48, -62], [-48, -36], [-38, -15]] },                          // path along A's west side
      { width: 9, points: [[-40, -114], [-12, -89], [101, 17], [135, 48]] }                 // public road along the north-east
    ],
    walkway: [[-26.4, -12.7], [-6, -20.9]],                                               // glass barrel-roofed walkway between A and B
    walls: [ [[-48.4, -110], [-72.9, 4]], [[-75.5, 16], [-91.4, 90]] ],                   // boundary wall along the highway, gap = gate
    tents: [[-59.5, -10.2], [-52.3, -10.2], [-59.5, -3.2], [-52.3, -3.2]],               // square white tent structure by the highway
    palms: [[-30, -6], [-20, -2], [-40, -28], [-44, -20], [-60, -30], [-58, -45], [-52, -70], [-30, -78], [-10, -75],
            [-66, 30], [-56, 50], [-40, 70], [-8, 8], [6, 30]],
    // Small buildings around the campus: x, z, width, depth, height, rotation (degrees), colour
    extras: [
      { x: 56, z: -1, w: 10, d: 10, h: 6, rot: 40, color: "#d8d2c4" },                    // service building east of B (GUESS)
      { x: 77, z: 4, w: 14, d: 10, h: 5, rot: 40, color: "#a5543f" },                     // red-roofed building
      { x: 68, z: 32, w: 12, d: 10, h: 8, rot: 10, color: "#e8e2d4" }
    ],
    neighbourhood: { x0: 55, x1: 160, z0: 25, z1: 110 },                                // dense houses to the south-east
    highway: { from: [-70.9, -104.5], to: [-108.3, 70.5] }                              // centre line of the Outer Ring Road flyover
  },

  // ----------------------------------------------------------
  //  ROOMS.  type is one of:
  //    classroom, lab, office, hall, studio, library
  //  Required: id, name, block, floor, slot (+ side for B and C)
  //  Optional: width, depth (metres) to override the default size.
  //  ALL rooms below are PLACEHOLDERS until real room lists arrive.
  // ----------------------------------------------------------
  rooms: [
    // ---- A Block (BJMC) ----
    { id: "A-001", name: "Reception & Lobby", block: "A", floor: 0, slot: 1, type: "office" },
    { id: "A-002", name: "TV Studio",         block: "A", floor: 0, slot: 2, type: "studio" },
    { id: "A-003", name: "Radio Studio",      block: "A", floor: 0, slot: 4, type: "studio" },
    { id: "A-101", name: "Room 101",          block: "A", floor: 1, slot: 0, type: "classroom" },
    { id: "A-102", name: "Room 102",          block: "A", floor: 1, slot: 1, type: "classroom" },
    { id: "A-103", name: "Edit Suite",        block: "A", floor: 1, slot: 2, type: "lab" },
    { id: "A-104", name: "Room 104",          block: "A", floor: 1, slot: 3, type: "classroom" },
    { id: "A-105", name: "Newsroom",          block: "A", floor: 1, slot: 4, type: "lab" },
    { id: "A-106", name: "Faculty Room",      block: "A", floor: 1, slot: 5, type: "office" },
    { id: "A-201", name: "Room 201",          block: "A", floor: 2, slot: 0, type: "classroom" },
    { id: "A-202", name: "Room 202",          block: "A", floor: 2, slot: 1, type: "classroom" },
    { id: "A-203", name: "Room 203",          block: "A", floor: 2, slot: 2, type: "classroom" },
    { id: "A-204", name: "Room 204",          block: "A", floor: 2, slot: 3, type: "classroom" },
    { id: "A-205", name: "Seminar Hall",      block: "A", floor: 2, slot: 4, type: "hall" },

    // ---- B Block (Law) ----
    { id: "B-001", name: "Library",           block: "B", floor: 0, side: "back",  slot: 1, type: "library", width: 18 },
    { id: "B-002", name: "Admin Office",      block: "B", floor: 0, side: "back",  slot: 5, type: "office" },
    { id: "B-101", name: "Moot Court",        block: "B", floor: 1, side: "back",  slot: 0, type: "hall", width: 18 },
    { id: "B-102", name: "Room 102",          block: "B", floor: 1, side: "back",  slot: 2, type: "classroom" },
    { id: "B-103", name: "Room 103",          block: "B", floor: 1, side: "back",  slot: 3, type: "classroom" },
    { id: "B-104", name: "Room 104",          block: "B", floor: 1, side: "front", slot: 1, type: "classroom" },
    { id: "B-105", name: "Room 105",          block: "B", floor: 1, side: "front", slot: 2, type: "classroom" },
    { id: "B-106", name: "Faculty Room",      block: "B", floor: 1, side: "front", slot: 5, type: "office" },
    { id: "B-201", name: "Room 201",          block: "B", floor: 2, side: "back",  slot: 1, type: "classroom" },
    { id: "B-202", name: "Room 202",          block: "B", floor: 2, side: "back",  slot: 2, type: "classroom" },
    { id: "B-203", name: "Room 203",          block: "B", floor: 2, side: "back",  slot: 4, type: "classroom" },
    { id: "B-204", name: "Room 204",          block: "B", floor: 2, side: "front", slot: 1, type: "classroom" },
    { id: "B-205", name: "Legal Aid Clinic",  block: "B", floor: 2, side: "front", slot: 4, type: "office" },
    { id: "B-301", name: "Room 301",          block: "B", floor: 3, side: "back",  slot: 2, type: "classroom" },
    { id: "B-302", name: "Room 302",          block: "B", floor: 3, side: "front", slot: 3, type: "classroom" },

    // ---- C Block (Engineering) ----
    { id: "C-001", name: "Glass Lobby & Reception", block: "C", floor: 0, side: "inner", slot: 5, type: "office" },
    { id: "C-101", name: "Room 101",          block: "C", floor: 1, side: "outer", slot: 2, type: "classroom" },
    { id: "C-102", name: "Room 102",          block: "C", floor: 1, side: "outer", slot: 3, type: "classroom" },
    { id: "C-103", name: "Computer Lab 1",    block: "C", floor: 1, side: "outer", slot: 5, type: "lab" },
    { id: "C-104", name: "Computer Lab 2",    block: "C", floor: 1, side: "outer", slot: 6, type: "lab" },
    { id: "C-105", name: "Room 105",          block: "C", floor: 1, side: "inner", slot: 3, type: "classroom" },
    { id: "C-106", name: "HOD Office",        block: "C", floor: 1, side: "inner", slot: 7, type: "office" },
    { id: "C-201", name: "Room 201",          block: "C", floor: 2, side: "outer", slot: 2, type: "classroom" },
    { id: "C-202", name: "Room 202",          block: "C", floor: 2, side: "outer", slot: 4, type: "classroom" },
    { id: "C-203", name: "Electronics Lab",   block: "C", floor: 2, side: "outer", slot: 7, type: "lab" },
    { id: "C-204", name: "Room 204",          block: "C", floor: 2, side: "inner", slot: 4, type: "classroom" },
    { id: "C-301", name: "Auditorium",        block: "C", floor: 3, side: "outer", slot: 4, type: "hall", width: 18 },
    { id: "C-302", name: "Room 302",          block: "C", floor: 3, side: "inner", slot: 6, type: "classroom" }
  ],

  // ----------------------------------------------------------
  //  OUTDOOR SPOTS for the "Go to" menu. yaw = which way you face
  //  in degrees (0 = north/towards B block, 90 = west, -90 = east).
  // ----------------------------------------------------------
  areas: [
    { id: "gate",     name: "Gate by the highway",          x: -64, z: 10,  yaw: -85 },
    { id: "lawn",     name: "Central lawn",                 x: 5,   z: 20,  yaw: -38 },
    { id: "walkway",  name: "Glass walkway",                x: -16, z: -15, yaw: 68 },
    { id: "tents",    name: "Tent structure",               x: -44, z: -6,  yaw: 90 },
    { id: "a-front",  name: "Outside A block",              x: -22, z: -22, yaw: 0 },
    { id: "b-front",  name: "B block front (like the photos)", x: 0, z: 10.7, yaw: -55, pitch: 12 },
    { id: "c-front",  name: "C block front plaza",          x: -33, z: 62,  yaw: -49 },
    { id: "c-entrance", name: "C block entrance (like the photo)", x: 11.7, z: 18.6, yaw: 118, pitch: 8 },
    { id: "flyover",  name: "View from the flyover",        x: -118, z: -8, y: 30, yaw: -84, pitch: -15 }
  ]
};
