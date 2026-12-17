import { cpSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
const root = resolve('public/vendor'); mkdirSync(root, {recursive:true});
const copies = [
 ['node_modules/bootstrap/dist/css/bootstrap.min.css','public/vendor/bootstrap.min.css'],
 ['node_modules/bootstrap/dist/js/bootstrap.bundle.min.js','public/vendor/bootstrap.bundle.min.js'],
 ['node_modules/jquery/dist/jquery.min.js','public/vendor/jquery.min.js'],
 ['node_modules/datatables.net/js/dataTables.min.js','public/vendor/dataTables.min.js'],
 ['node_modules/datatables.net-bs5/js/dataTables.bootstrap5.min.js','public/vendor/dataTables.bootstrap5.min.js'],
 ['node_modules/datatables.net-bs5/css/dataTables.bootstrap5.min.css','public/vendor/dataTables.bootstrap5.min.css']
];
for (const [src,dst] of copies) { mkdirSync(dirname(resolve(dst)),{recursive:true}); cpSync(resolve(src),resolve(dst)); }
console.log('Local Bootstrap, jQuery and DataTables assets copied into public/vendor.');
