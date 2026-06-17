const fs = require('fs');
const path = require('path');

exports.handler = async (event, context) => {
    // Apunta a la carpeta de materias dentro de public
    const rutaMaterias = path.join(__dirname, '../../public/materias');
    const estructura = {};

    try {
        if (fs.existsSync(rutaMaterias)) {
            const carpetasMaterias = fs.readdirSync(rutaMaterias);
            
            carpetasMaterias.forEach(materia => {
                const rutaMateriaCompleta = path.join(rutaMaterias, materia);
                
                // Si es una carpeta, leemos los exámenes de adentro
                if (fs.statSync(rutaMateriaCompleta).isDirectory()) {
                    const archivos = fs.readdirSync(rutaMateriaCompleta);
                    // Filtramos archivos del sistema ocultos
                    estructura[materia] = archivos.filter(archivo => !archivo.startsWith('.'));
                }
            });
        }

        return {
            statusCode: 200,
            headers: { 
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*" 
            },
            body: JSON.stringify(estructura)
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message })
        };
    }
};