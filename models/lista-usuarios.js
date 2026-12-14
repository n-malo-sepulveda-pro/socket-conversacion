/*
{
    id:"",
    "apodo":"",
    "sala":""
}
*/

class ListaUsuarios
{
    constructor()
    {
        this.personas=[];
    }

    agregarPersona(id,apodo,sala="")
    {
        let persona={id,apodo,sala};
        this.personas.push(persona);
        return this.personas;
    }

    obtenerFichaPersona(id)
    {
        const personaBuscada=this.personas.filter(elemento=>{
            return elemento.id===id
        })[0];
        return personaBuscada;
    }

    obtenerTodoPersonal()
    {
        return this.personas;
    }

    obtenerPersonasPorSala(sala)
    {
        return this.personas.filter(elemento=>elemento.sala===sala);
    }

    quitarPersona(id)
    {
        const fichaPersonaQuitada=this.obtenerFichaPersona(id);
        this.personas=this.personas.filter(elemento=>elemento.id!==id);
        return fichaPersonaQuitada;
    }

}

module.exports=ListaUsuarios;