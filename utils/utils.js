const crearMensaje=(apodo,mensaje)=>{
    return {apodo,mensaje,fecha:new Date().getTime()};
};

module.exports={
    crearMensaje
}