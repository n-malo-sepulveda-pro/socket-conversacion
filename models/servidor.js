process.loadEnvFile();
require("dotenv-expand").expand({ ignoreProcessEnv: false });
const express=require('express');
const objES=require('socket.io');
const objHttp=require('http');
const ruta=require('path');
const puerto=process.env.PUERTO;

const app=express();
const rutaPublica=ruta.resolve(__dirname, '../public');

let servidor=objHttp.createServer(app);

app.use(express.static(rutaPublica));

// IO = esta es la comunicacion del backend
module.exports.io=objES(servidor);
require('./../sockets/socket');

servidor.listen(puerto, (err) => {
    if (err) throw new Error(err);
    console.log(`Servidor ejecutándose en el puerto ${puerto}`);
});