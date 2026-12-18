const objParametros=new URLSearchParams(window.location.search);
const objSocket=io();

const sala=objParametros.get("sala");

let contenedorUsuarios=$("#divUsuarios");
let contenedorMensajes=$("#divCajaConversacion");
let formularioMensaje=$("#formMensaje");
let cuadroMensaje=$("#txa_mensaje");
let cuadroSala=$("#nombreSala");

//Rutinas para desplegar usuarios

const desplazarContenidoFondo=()=>{

    // selectors
    const mensajeNuevo = contenedorMensajes.children('li:last-child');
    
    // heights
    const clientHeight = contenedorMensajes.prop('clientHeight');
    const scrollTop = contenedorMensajes.prop('scrollTop');
    const scrollHeight = contenedorMensajes.prop('scrollHeight');
    const newMessageHeight = mensajeNuevo.innerHeight();
    const lastMessageHeight = mensajeNuevo.prev().innerHeight() || 0;
    
    if (clientHeight + scrollTop + newMessageHeight + lastMessageHeight >= scrollHeight) 
    {
        contenedorMensajes.scrollTop(scrollHeight);
    }
};


const desplegarUsuariosFront=(listaPersonas)=>{
    cuadroSala.html(sala);
    let contenidoHTM=`<li>
        <a href="javascript:void(0)" class="active"> Chat de <span>${sala}</span></a>
    </li>\n`;
    if(listaPersonas.length>0)
    {
        listaPersonas.forEach((elemento,indice)=>{
            contenidoHTM+=  `<li>
                                <a data-id="${elemento.id}" href="javascript:void(0)"><img src="assets/images/users/1.jpg" alt="user-img" class="img-circle"> <span>${elemento.apodo}<small class="text-success">online</small></span></a>
                            </li>\n`;
        });
    }
    contenidoHTM+=`<li class="p-20"></li>\n`;
    if(contenedorUsuarios.length>0)
    {
        contenedorUsuarios.html(contenidoHTM);
    }
};

const desplegarMensajesFront=(fichaMensaje,esUsuarioEmisor=false)=>{
    const valorHoraFecha=new Date(fichaMensaje.fecha);
    const textoHora=valorHoraFecha.getHours()+":"+valorHoraFecha.getMinutes();
    let claseAdministradora="info";    

    let contenidoHTM=``;
    let contenidoHTMImagen=`<div class="chat-img"><img src="assets/images/users/1.jpg" alt="user" /></div>\n`;
    if(fichaMensaje.apodo==="Admin")
    {
        claseAdministradora="danger";
        contenidoHTMImagen=``;
    }
    else
    {

        contenidoHTM=   `<li class="animated fadeIn">
                            ${contenidoHTMImagen}
                            <div class="chat-content">
                                <h5>${fichaMensaje.apodo}</h5>
                                <div class="box bg-light-${claseAdministradora}">${fichaMensaje.mensaje}</div>
                            </div>
                            <div class="chat-time">${textoHora}</div>
                        </li>`;
        if(esUsuarioEmisor)
        {
            contenidoHTM=   `<li class="reverse">
                                <div class="chat-content">
                                    <h5>${fichaMensaje.apodo}</h5>
                                    <div class="box bg-light-inverse">${fichaMensaje.mensaje}</div>
                                </div>
                                <div class="chat-img"><img src="assets/images/users/5.jpg" alt="user" /></div>
                                <div class="chat-time">${textoHora}</div>
                            </li>`;
        }
    }
        
    contenedorMensajes.append(contenidoHTM);
};

//Auditores
contenedorUsuarios.on("click","a",function(){
    const idElemento=$(this).data("id");
    if(idElemento)
    {
        console.log(idElemento);
    }
});

cuadroMensaje.on("keyup",function({keyCode:codigoTecla}){
    if(codigoTecla===13)
    {
        if(cuadroMensaje.val().trim().length===0)
        {
            return;
        }
        objSocket.emit('enviar-mensaje', {
            apodo: objParametros.get('apodo'),
            mensaje: cuadroMensaje.val().trim()
        },(fichaMensaje)=>{
            desplegarMensajesFront(fichaMensaje,true);
            cuadroMensaje.val("").focus();
            desplazarContenidoFondo();
        });
    }
});

formularioMensaje.on("submit",function(evento){
    evento.preventDefault();
    if(cuadroMensaje.val().trim().length===0)
    {
        return;
    }
    // Enviar información
    objSocket.emit('enviar-mensaje', {
        apodo: objParametros.get('apodo'),
        mensaje: cuadroMensaje.val().trim()
    },(fichaMensaje)=>{
        desplegarMensajesFront(fichaMensaje,true);
        cuadroMensaje.val("").focus();
        desplazarContenidoFondo();
    });
});