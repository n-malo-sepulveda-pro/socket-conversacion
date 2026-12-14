let objSocket=io();

objSocket.on('connect', ()=>{
    console.log('Conectado al servidor');
});

// escuchar
objSocket.on('disconnect',()=>{
    console.log('Desconectado del servidor');
});

// Enviar información
objSocket.emit('enviar-mensaje', {
    usuario: 'Nicolo',
    mensaje: 'Probando...'
}, (resp)=>{
    console.log('respuesta del back:\n', resp);
});

// Escuchar información
objSocket.on('enviar-mensaje', (mensaje)=>{
    console.log('Servidor:', mensaje);
});