import fs from 'node:fs';

// ICO con un PNG de 256x256 embebido (soportado por navegadores y Windows).
const png = fs.readFileSync('public/favicon-256.png');

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reservado
header.writeUInt16LE(1, 2); // tipo: icono
header.writeUInt16LE(1, 4); // número de imágenes

const entry = Buffer.alloc(16);
entry.writeUInt8(0, 0); // ancho 256 (0 = 256)
entry.writeUInt8(0, 1); // alto 256
entry.writeUInt8(0, 2); // colores
entry.writeUInt8(0, 3); // reservado
entry.writeUInt16LE(1, 4); // planos
entry.writeUInt16LE(32, 6); // bits por píxel
entry.writeUInt32LE(png.length, 8); // tamaño de la imagen
entry.writeUInt32LE(22, 12); // offset

fs.writeFileSync('public/favicon.ico', Buffer.concat([header, entry, png]));
console.log('favicon.ico generado');
