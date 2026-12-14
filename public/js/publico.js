const etiquetaTurno1=document.querySelector("#lblTicket1");
const etiquetaEscritorio1=document.querySelector("#lblEscritorio1");
const etiquetaTurno2=document.querySelector("#lblTicket2");
const etiquetaEscritorio2=document.querySelector("#lblEscritorio2");
const etiquetaTurno3=document.querySelector("#lblTicket3");
const etiquetaEscritorio3=document.querySelector("#lblEscritorio3");
const etiquetaTurno4=document.querySelector("#lblTicket4");
const etiquetaEscritorio4=document.querySelector("#lblEscritorio4");
const objSocket=io();



objSocket.on('estado-actual-turno', (cargaUtil) => {
    const objAudio=new Audio('./audio/new-ticket.mp3');
    objAudio.play();
    const [turno1,turno2,turno3,turno4]=cargaUtil;
    if(turno1)
    {
        if(etiquetaTurno1)
        {
            etiquetaTurno1.innerText=`Turno ${turno1.numero}`;
        }
        if(etiquetaEscritorio1)
        {
            etiquetaEscritorio1.innerText=turno1.posicion;
        }
    }
    if(turno2)
    {
        if(etiquetaTurno2)
        {
            etiquetaTurno2.innerText=`Turno ${turno2.numero}`;
        }
        if(etiquetaEscritorio2)
        {
            etiquetaEscritorio2.innerText=turno2.posicion;
        }    
    }
    if(turno3)
    {
        if(etiquetaTurno3)
        {
            etiquetaTurno3.innerText=`Turno ${turno3.numero}`;
        }
        if(etiquetaEscritorio3)
        {
            etiquetaEscritorio3.innerText=turno3.posicion;
        }    
    }
    if(turno4)
    {
        if(etiquetaTurno4)
        {
            etiquetaTurno4.innerText=`Turno ${turno4.numero}`;
        }
        if(etiquetaEscritorio4)
        {
            etiquetaEscritorio4.innerText=turno4.posicion;
        }    
    }
});

