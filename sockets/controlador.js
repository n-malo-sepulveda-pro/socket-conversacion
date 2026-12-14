const ControlTicket=require("../models/control-ticket");
const objControladorTicket=new ControlTicket();


const controlarSocket=(socket)=>{
    
    socket.emit('ultimo-turno',objControladorTicket.ultimo);
    socket.emit('estado-actual-turno',objControladorTicket.listaUltimos);
    socket.emit('turnos-pendientes',objControladorTicket.turnos.length);

    socket.on('siguiente-turno', ( cargaUtil, callback ) => {
        const turnoSiguiente=objControladorTicket.asignarSiguiente();
        callback(turnoSiguiente);
        socket.broadcast.emit('turnos-pendientes',objControladorTicket.turnos.length);
        //TODO: notificar turno pendiente de asignación.
    })
    socket.on('atencion-turno', ( {escritorio:cargaUtil}, callback ) => {
        
        if(!cargaUtil)
        {
            return callback({
                ok:false,
                mensaje:"Se debe proporcionar un valor de escritorio"
            });
        }
        const objTicket=objControladorTicket.atenderTurno(cargaUtil);
        
        socket.broadcast.emit('estado-actual-turno',objControladorTicket.listaUltimos);
        socket.emit('turnos-pendientes',objControladorTicket.turnos.length);
        socket.broadcast.emit('turnos-pendientes',objControladorTicket.turnos.length);

        
        if(!objTicket)
        {
            callback({
                ok:false,
                mensaje:"Se gestionaron los turnos"
            });
        }
        callback({
            ok:true,
            objTicket
        });
    })
}



module.exports = {
    controlarSocket
}

