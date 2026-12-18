

if (!objParametros.has('apodo') || !objParametros.has('sala')) {
    window.location = 'index.html';
    throw new Error('El apodo y la sala son necesarios');
}

const fichaUsuario={
    apodo:objParametros.get('apodo'),
    sala:objParametros.get('sala')
};



objSocket.on('connect',()=>{
    console.log('Conectado al servidor');
    objSocket.emit('entrar-conversacion', fichaUsuario,(salida)=>{
        desplegarUsuariosFront(salida);
    });

});

// escuchar
objSocket.on('disconnect',()=>{
    console.log('Desconectado del servidor');
});


// Enviar información
// objSocket.emit('enviar-mensaje', {
//     apodo: 'Fernando',
//     mensaje: 'Hola Mundo'
// },(resp)=>{
//     console.log('respuesta server: ', resp);
// });

// Escuchar información
objSocket.on('enviar-mensaje',(resp)=>{
    desplegarMensajesFront(resp,false);
    desplazarContenidoFondo();
});

//Escuchar cambios de usuarios (ingreso/salida de usuario):
objSocket.on('listar-usuarios', (salida)=>{
    desplegarUsuariosFront(salida);
});

//Procesado de mensajes privados:
objSocket.on('enviar-mensaje-privado',(mensaje)=>{
    console.log('Mensaje Privado:', fichaMensaje);
});