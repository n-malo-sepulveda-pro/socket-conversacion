const objSocket=io();

const objParametros=new URLSearchParams(window.location.search);
if(!objParametros.has("apodo")&&!objParametros.has("sala"))
{
    window.location="index.html";
    throw new Error("Se debe proporcionar un apodo o una sala");
}

const fichaUsuario={
    apodo:objParametros.get("apodo"),
    sala:objParametros.get("sala")
};

objSocket.on('connect', ()=>{
    console.log('Conectado al servidor');
    objSocket.emit('entrar-conversacion',fichaUsuario,(salida)=>{
        console.log("salida desde el back:\n"+JSON.stringify(salida));
    });
});

// escuchar
objSocket.on('disconnect',()=>{
    console.log('Desconectado del servidor');
});

// Enviar información
/*objSocket.emit('enviar-mensaje', {
    usuario: 'Nicolo',
    mensaje: 'Probando...'
}, (resp)=>{
    console.log('respuesta del back:\n', resp);
});*/


// Enviar información
objSocket.on('enviar-mensaje', (resp)=>{
    console.log('respuesta del back:\n', resp);
});

//Escuchar cambios de usuarios (ingreso/salida de usuario):
objSocket.on('listar-usuarios', (salida)=>{
    console.log(salida);
});

//Procesado de mensajes privados:
objSocket.on('enviar-mensaje-privado', (fichaMensaje)=>{
    console.log(`mensaje privado:\n${fichaMensaje}`);
});