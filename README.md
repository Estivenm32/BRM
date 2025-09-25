															Prueba Tecnica BRM
															

# Descripción 

Este proyecto se realiza con el fin de crear un API Rest con entrada y salida de tipo JSON de un inventario con las 
especificaciones dadas en la prueba tecnica. 

Este Proyecto se realizó con el fin de cumplir el siguiente requerimiento: Evaluar  habilidades y conocimientos

# Requisitos previos

>Tener instalada una versión de Node js en mi caso tengo la versión (22.11.0)
>Tener instalada una versión de MySQL Workbench en mi caso la versión (8.0 CE)


# Pasos para ejecutar el proyecto 

>Descargar el proyecto "BRM"
>Dentro del proyecto se encuenta una carpeta llamada "DB" donde se encuenta la base de datos del proyecto, la base de datos 
debe ser ejecutada de forma local en el gestor de MySQL
	
>Abrir el proyecto "BRM/inventario-api" en un editor de código, puede utilizar Visual Studio Code. 
>En la carpeta config abrir el archivo db.js y verificar que la conexión de la base de datos MySQL sean las mismas que las credenciales configuradas en tu MySQL Workbench:

	user: 'root', 
	password: 'tu_contraseña' - "ejemplo: 54321 o root"
  
>En la terminal del Visual Studio Code o en CMD(Si lo ejecutas en cmd debe ser como Administrador), ubicarse dentro de la carpeta  "inventario-api"  Y ejecutar el comando "node server.js" y debe mostrar:

	Conexión con la base de datos establecida correctamente
	Servidor corriendo en http://localhost:3000
	
	Nota: en caso de que no se realice la conexión de forma correcta, debe verificar que las credenciales del archvibo db.js esten correctas.
	
>Probar las rutas en Postman (CRUD)

# Tecnologias:


>Node js
>Express
>MySQL


# Créditos

Estiven Mampira
