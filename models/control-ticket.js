const ruta=require("path");
const objFS=require("fs");
const Ticket=require("./ticket");

class ControlTicket
{
    //Atributos:

    //Constructor:
    constructor()
    {
        this.ultimo=0;
        this.fechaEjecucion=new Date().getDate();
        this.turnos=[];
        this.listaUltimos=[];
        this.inicializar();
    }
    //GET-SET
    get pasarAJSON()
    {
        return {
            ultimo: this.ultimo,
            fechaEjecucion: this.fechaEjecucion,
            turnos: this.turnos,
            listaUltimos: this.listaUltimos
        };
    }
    //Métodos:
    almacenarDatosPersistente()
    {
        const rutaAlmacenamiento=ruta.join(__dirname,"../data/datos.json");
        objFS.writeFileSync(rutaAlmacenamiento,JSON.stringify(this.pasarAJSON));
    }

    inicializar()
    {
        const {ultimo,fechaEjecucion,turnos,listaUltimos}=require("../data/datos.json");
        if(fechaEjecucion===this.fechaEjecucion)
        {
            this.turnos=turnos;
            this.ultimo=ultimo;
            this.listaUltimos=listaUltimos;
        }
        else
        {
            this.almacenarDatosPersistente();
        }

    }

    asignarSiguiente()
    {
        this.ultimo+=1;
        const objetoTicket=new Ticket(this.ultimo,null);
        this.turnos.push(objetoTicket);
        this.almacenarDatosPersistente();
        return "Ticket "+objetoTicket.numero;
    }

    atenderTurno(posicion)
    {
        //Verificar existencia de turnos:
        if(this.turnos.length===0)
        {
            return null;
        }
        const fichaTurno=this.turnos.shift();
        fichaTurno.posicion=posicion;
        this.listaUltimos.unshift(fichaTurno);
        if(this.listaUltimos.length>parseInt(process.env.CAPACIDAD_ULTIMOS,10))
        {
            this.listaUltimos.splice(-1,1);
        }
        this.almacenarDatosPersistente();
        return fichaTurno;
    }
}

module.exports=ControlTicket;