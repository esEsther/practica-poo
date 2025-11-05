// Debes crear una clase Libro que represente un libro dentro de la biblioteca.

class biblioteca {
    constructor(titulo, autor, isbn) {
        this.titulo = titulo
        this.autor = autor
        this.isbn = isbn
        this._estado = 'diponible'
    }
    prestar = function() {
        return this._estado = 'prestado'
    }
    devolver = function() {
        return this._estado = 'disponible'
    }
    getEstado = function() {
        return this._estado
    }
    // get estado () {
    //     return this._estado
    // }

    /* prestar(): cambia el estado del libro a prestado
devolver(): cambia el estado del libro a disponible
getEstado(): retorna si el libro está prestado o disponible */

}



class coleccionDeLibros{
    constructor(biblioteca) {
        this.nombre = biblioteca
        this.libros = []
    }
    agregarLibro = function (libro) {
        return this.libros.push(libro)
    }
    buscarPorIsbn = function (isbn) {
        return this.libros.find((libro) => libro.isbn === isbn)
    }
    prestarLibro = function (isbn) {
        let libro = this.buscarPorIsbn(isbn)
        return libro.prestar()
    }
    devolverLibro = function (isbn) {
        let libro = this.buscarPorIsbn(isbn)
        return libro.devolver()
    }
    mostrarLibros = function () {
     this.libros.forEach(element => {
          console.log(`${element.titulo} fue escrito por ${element.autor}, con isbn ${element.isbn} y está ${element.getEstado()}`) 
        });
        
    }
}
const libro1 = new biblioteca("Cien años de soledad", "Gabriel García Márquez", "11111");
console.log(libro1.getEstado()); // "Disponible"
libro1.prestar();
console.log(libro1.getEstado()); // "Prestado"

const biblio = new coleccionDeLibros("Biblioteca Central");
console.log(biblio)
const libro2 = new biblioteca("1984", "George Orwell", "12345");

biblio.agregarLibro(libro2);
console.log(biblio.libros)
biblio.prestarLibro("12345");
console.log(libro2.getEstado())
biblio.mostrarLibros()
biblio.mostrarLibros(); // muestra el libro como "Prestado"
biblio.agregarLibro(libro1)
biblio.mostrarLibros()