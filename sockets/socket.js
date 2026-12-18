const { io:objES } = require('../models/servidor');
const ListaUsuarios=require("../models/lista-usuarios");
const {crearMensaje}=require("../utils/utils");

const listado=new ListaUsuarios();

objES.on('connection', (cliente) =>{
    cliente.on('entrar-conversacion',(fichaUsuario,callback)=>{
        if(!fichaUsuario.apodo||!fichaUsuario.sala)
        {
            return callback({
                es_correcto:false,
                mensaje:"Favor proporcionar un apodo/sala"
            })
        }
        cliente.join(fichaUsuario.sala);
        listado.agregarPersona(cliente.id,fichaUsuario.apodo,fichaUsuario.sala);        
        cliente.broadcast.to(fichaUsuario.sala).emit('listar-usuarios',listado.obtenerPersonasPorSala(fichaUsuario.sala));
        cliente.broadcast.to(fichaUsuario.sala).emit('enviar-mensaje', crearMensaje('Admin',`${fichaUsuario.apodo} se unió a la conversación.`));
        callback(listado.obtenerPersonasPorSala(fichaUsuario.sala));
    });

    cliente.on("enviar-mensaje",(ficha,callback)=>{
        const fichaPersona=listado.obtenerFichaPersona(cliente.id);
        const fichaMensaje=crearMensaje(fichaPersona.apodo,ficha.mensaje);
        cliente.broadcast.to(fichaPersona.sala).emit('enviar-mensaje',fichaMensaje);
        callback(fichaMensaje);
    });

    cliente.on("disconnect",()=>{
        const fichaRemovida=listado.quitarPersona(cliente.id);
        cliente.broadcast.to(fichaRemovida.sala).emit('enviar-mensaje', crearMensaje('Admin',`${fichaRemovida.apodo} salió de la conversación.`));
        cliente.broadcast.to(fichaRemovida.sala).emit('listar-usuarios',listado.obtenerPersonasPorSala(fichaRemovida.sala));
    });

    cliente.on('enviar-mensaje-privado', (datos)=>{
        const fichaEmisor=listado.obtenerFichaPersona(cliente.id);
        cliente.broadcast.to(datos.destinatario).emit('enviar-mensaje-privado',crearMensaje(fichaEmisor.apodo,datos.mensaje));
    });
});