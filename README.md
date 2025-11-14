# DevsugestionProductos

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.19.

## Cómo instalar y ejecutar el Frontend

# A.Instalación desde archivo .ZIP

Descomprime el archivo descargado.

Abrir una terminal dentro de la carpeta del proyecto:

cd devsuggestion-productos

Instalar dependencias:
npm install

Ejecutar la aplicación:

ng serve -o

El frontend iniciará en:

http://localhost:4200


# B. Instalación clonando el repositorio desde GitHub

Ejecutar en la terminal:

git clone https://github.com/jehisoncifuentes-code/Devsugestion-productos.git

Entra a la carpeta:

cd Devsugestion-productos

Instala dependencias:

npm install

Ejecuta la app:

npm start

## Conexión del Frontend con el Backend

El frontend consume los servicios REST del backend repo-interview-mail.

Configuración en:

src/environments/environment.ts

Ejemplo:

export const environment = {
  apiUrl: 'http://localhost:3002/bp'
};

## Configuración y ejecución del Backend (repo-interview-mail)

El backend usa routing-controllers y debe tener habilitado CORS en main.ts:

const app = createExpressServer({
  cors: true,
  routePrefix: "/bp",
  controllers: [ __dirname + "/controllers/*{.js,.ts}" ],
});

## Funcionalidades disponibles en el Frontend

El usuario puede:

Cargar la lista de productos
Crear nuevos productos
Editar productos existentes
Eliminar productos
Buscar productos dentro de la tabla

se implemento la paginacion en la tabla
se valida productos existentes

## Agregar producto 

Campo logo : en el campo se debe capturar solo el nombre de las imagenes cargadas en el proyecto 
se pueden usar las siguientes :

businessicon.png
cardcrediticon.png
dollarmoneyicon.png

## Ejecucion pruebas unitarias

Ejecución de pruebas unitarias (Jest)

El proyecto incluye tres pruebas unitarias que validan la funcionalidad del frontend.

# Tests incluidos:

agregar-producto.component.spec.ts

lista-productos.component.spec.ts

productos.service.spec.ts

# Para Ejecutar pruebas:

# Test servicios  

npx jest --config ./jest.config.cjs src/app/shared/Productos/Services/productos.service.spec.ts --runInBand

# Test Completo

npm test
