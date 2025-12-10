// Importar Express para la creación del servidor
const express = require('express');
const app = express();

// Configurar Express para poder parsear datos del formulario
app.use(express.urlencoded({ extended: true }));

// Página inicial con el formulario para ingresar el nombre del animal favorito
app.get('/', (req, res) => {
    // Mostrar el formulario al cargar la página inicial
    res.sendFile(__dirname + '/index.html');
});

// Página para mostrar el nombre del animal favorito ingresado
app.post('/animal', (req, res) => {
    // Obtener el nombre del animal favorito enviado desde el formulario
    const animal = req.body.animal;

    // Mostrar el nombre del animal favorito en una página nueva
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta http-equiv="X-UA-Compatible" content="IE=edge">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Animal Favorito</title>
        </head>
        <body>

        <div class="title">Tu animal favorito es:</div>
            <div class="animal">${animal}</div>

            <a href="/">Volver al formulario</a>
        </body>
        </html>


    <!--Realice este estilo para darle un bonito diseño y una transición al resultado del formulario -->

      <style>
            /* 
               Reseteo básico para evitar márgenes y comportamientos
               diferentes entre navegadores.
            */

            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            /*
               Estilos generales del body:
               - Centrado vertical y horizontal
               - Columna para que el texto quede uno debajo del otro
               - Fuente limpia (Poppins)
               - Fondo blanco
               - Animación de entrada
            */

            body {
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: column;
                font-family: "Poppins", Arial, sans-serif;
                background: #ffffff;
                color: #333;
                text-align: center;

                /* Animación para que toda la página aparezca suave */
                animation: fadeIn 0.8s ease-out forwards;
                opacity: 0; /* Comienza invisible */
            }

            /*
               Animación fadeIn:
               - Comienza transparente y un poco abajo
               - Aparece y sube ligeramente
            */
            @keyframes fadeIn {
                0% { 
                    opacity: 0; 
                    transform: translateY(20px); 
                }
                100% { 
                    opacity: 1; 
                    transform: translateY(0); 
                }
            }

            /*
               Estilo del texto "Tu animal favorito es:"
            */
            .title {
                font-size: 2.2rem;
                font-weight: 600;
                color: #444;
                margin-bottom: 5px;
            }

            /*
               Estilo del nombre del animal:
               - Grande
               - Llamativo
               - Color azul elegante
               - Animación pop
            */

            .animal {
                font-size: 2.8rem;
                font-weight: 700;
                color: #0078ff;
                margin-top: 5px;
                margin-bottom: 25px;

                /* Aparece con una animación que aumenta el tamaño */

                animation: pop 0.8s ease-out forwards;
                opacity: 0; /* Comienza invisible */
            }

            /*
               Animación pop:
               - Comienza más pequeño y transparente
               - Aparece creciendo suavemente
            */

            @keyframes pop {
                0% {
                    opacity: 0;
                    transform: scale(0.8);
                }
                100% {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            /*
               Estilos del botón "Volver al formulario"
            */

            a {
                text-decoration: none;
                padding: 10px 25px;
                background: #007bff;
                color: white;
                border-radius: 8px;
                font-size: 1rem;
                transition: 0.2s ease;
            }

            /* Cambio de color al pasar el mouse */
            
            a:hover {
                background: #005dc1;
            }
        </style>
    `);
});



// Iniciar el servidor en el puerto 3000
app.listen(3000, () => {
    console.log('Servidor iniciado en http://localhost:3000');
});