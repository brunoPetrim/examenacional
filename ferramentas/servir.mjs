// Servidor local só para ver o site (o GitHub Pages faz esse papel em produção). Uso: node ferramentas/servir.mjs [porta]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png' };
const porta = Number(process.argv[2] || 3300);

http.createServer((req, res) => {
    const caminho = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let arquivo = path.join(RAIZ, caminho);
    if (!arquivo.startsWith(RAIZ)) { res.writeHead(403).end(); return; }
    if (caminho.endsWith('/')) { arquivo = path.join(arquivo, 'index.html'); }
    fs.readFile(arquivo, (erro, dados) => {
        if (erro) { res.writeHead(404).end('não encontrado'); return; }
        res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(dados);
    });
}).listen(porta, '127.0.0.1', () => console.log(`http://localhost:${porta}`));
