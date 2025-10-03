type Usuario = {
  id: number;
  name: string;
  username: string;
  email: string;
}
 
const procesarUsuarios = (usuarios: Usuario[]): string =>{
    //
    const filtrada = usuarios.filter((u)=> u.id<=5)
    const frases:string[] = filtrada.map((n)=> {
        return "Nombre: "+n.name+", Username: "+n.username;
    })
    const Final = frases.reduce((acc, curr, index) => {
        if (index === 0) {       // .at(0)
            return curr;
        }else{
            return acc + ", " + curr;
        }
    }, "");
    return Final;
}
 
// Ejemplo de uso (puedes crear un array de usuarios de prueba):
const usuariosDePrueba = [
    { id: 1, name: 'Juan', username: 'juanito', email: 'juan@example.com' },
    { id: 2, name: 'Maria', username: 'mariita', email: 'maria@example.com' },
    { id: 6, name: 'Pedro', username: 'pedrito', email: 'pedro@example.com' }
];
 
const resultadoProcesado = procesarUsuarios(usuariosDePrueba);
console.log(`Resultado procesado: ${resultadoProcesado}`); // Debería imprimir "Nombre: Juan, Username: juanito, Nombre: Maria, Username: mariita"