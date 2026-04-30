# Front Page

FrontPage es una plataforma digital diseñada para la creación y gestión de contenido tipo blog. Para construir esta aplicación, seleccioné tecnologías modernas que permiten un equilibrio entre rapidez y robustez:

- Next.js: Elegido para agilizar el proceso de desarrollo. Esta herramienta permite que la navegación entre páginas sea instantánea y que la aplicación esté lista para crecer fácilmente en el futuro.

- Prisma & PostgreSQL: Para manejar la información, utilicé una base de datos relacional. Esto es fundamental en un blog, ya que los autores, los artículos y los comentarios están conectados entre sí de formas complejas.

## Funcionalidades Principales 

- La aplicación cuenta con todas las herramientas necesarias para gestionar una comunidad de escritores:

- Registro: Creación de cuentas nuevas de forma sencilla.

- Inicio de Sesión: Acceso seguro para usuarios existentes.

- Gestión de Blogs: Permite crear, visualizar, editar o eliminar el espacio principal del autor.

- Gestión de Publicaciones: Los usuarios pueden redactar nuevos artículos, actualizar los actuales o borrarlos cuando lo deseen.

- Opción para que los usuarios guarden sus publicaciones favoritas y las consulten fácilmente más tarde.


## Montar app en dev

1. Instalar node modules ```npm install```
2. Renombrar .env.template a .env y añadir variables de entorno
3. Generar prisma client ```npx prisma generate```
4. Realizar migración de prisma ```npx prisma migrate dev```
5. Ejecutar seed ```npm run seed```
6. Ejecutar ```npm run dev```
