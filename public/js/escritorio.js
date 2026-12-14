const tituloSeccion=document.querySelector('#tituloSeccion');
const teclaProceso=document.querySelector('#btnProceso');
const teclaAtencion=document.querySelector('#btnAtencionTurno');
const numeroTurno=document.querySelector('#numeroTurno');
const numeroPendientes=document.querySelector('#lblPendientes');
const contenedorAlerta=document.querySelector('#contenedorAlerta');
const textoAlerta=document.querySelector('#textoAlerta');

if(contenedorAlerta)
{
    contenedorAlerta.style.display="none";
}
const objSocket=io();

const parametroBusqueda=new URLSearchParams(window.location.search);
if(!parametroBusqueda.has('escritorio'))
{
    window.location="index.html";
    throw new Error("Se debe proporcionar un valor de escritorio");
}
const escritorio=parametroBusqueda.get('escritorio');
tituloSeccion.innerText=escritorio;

objSocket.on('connect', () => {

    if(teclaAtencion)
    {
        teclaAtencion.disabled=false;
    }
    
});

objSocket.on('ultimo-turno', (turno) => {
    if(parseInt(turno,10)>0)
    {
        //etiquetaNuevo.innerText="Ticket "+turno;
    }
});

objSocket.on('disconnect', () => {
    if(teclaAtencion)
    {
        teclaAtencion.disabled=true;
    }
});

objSocket.on('turnos-pendientes',(salida)=>{    
    if(numeroPendientes)
    {
        if(salida===0)
        {
            numeroPendientes.style.display="none";
        }
        else
        {
            numeroPendientes.style.display="";
            numeroPendientes.innerText=salida;
        }
    }
});

if(teclaAtencion)
{
    teclaAtencion.addEventListener( 'click', () => {
        const cargaUtil={escritorio};
        objSocket.emit('atencion-turno', cargaUtil, ({ok,mensaje,objTicket})=> {
            if(!ok)
            {
                numeroTurno.innerText=`nadie.`;
                return contenedorAlerta.style.display="";
            }
            numeroTurno.innerText=`Turno ${objTicket.numero}`
        });
        
    });
}