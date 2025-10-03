import axios from "axios";

type Usuario =  {
    userId: number,
    id: number,
    title: string
    body:string
}
const obtenerTitulosDePosts = async (): Promise<string[]> =>{
    const URL= "https://jsonplaceholder.typicode.com/posts"
    const titulos = await axios.get(URL).then((response)=>{
        const titulos:string[] = response.data.map((t:Usuario)=>{
            return t.title
        })
        return titulos;
    })
    return titulos;
}
 

// Ejemplo con async/await (opcional, para practicar):
async function ejecutarObtenerTitulos() {
  try {
    const titulos = await obtenerTitulosDePosts();
    console.log(`Títulos de los posts (con async/await): ${titulos}`);
  } catch (error) {
    console.error(`Error al obtener los títulos (con async/await): ${error}`);
  }
}
 
ejecutarObtenerTitulos();