const teclaProceso=document.querySelector('#btnProceso');
const etiquetaNuevo=document.querySelector("#lblNuevoTurno")
const objSocket=io();

objSocket.on('connect', () => {

    if(teclaProceso)
    {
        teclaProceso.disabled=false;
    }
    
});

objSocket.on('ultimo-turno', (turno) => {
    if(parseInt(turno,10)>0)
    {
        etiquetaNuevo.innerText="Ticket "+turno;
    }
});

objSocket.on('disconnect', () => {
    if(teclaProceso)
    {
        teclaProceso.disabled=true;
    }
});




if(teclaProceso)
{
    teclaProceso.addEventListener( 'click', () => {
        
        
        objSocket.emit('siguiente-turno', null, (turno) => {
            etiquetaNuevo.innerText=turno;
        });

    });
}
