# Curso de MCP: Conecta LLMs y Agentes de IA con Apps Externas
> Creado por `Santiago Hernández`.

---

+ Model Context Protocol (MCP):
    + **Definición breve**: Es un protocolo estándar y abierto (creado por Anthropic) que actúa como una interfaz unificada para conectar modelos de lenguaje (LLMs) y agentes de IA con fuentes de datos externas, APIs, bases de datos y herramientas locales.
    + **La analogía clave**: Es el "USB-C de la IA". Antes de MCP, si querías que un modelo leyera tu PostgreSQL, tenías que escribir un conector a medida; si querías que leyera tu Docker, otro conector distinto. Con MCP, creas un Servidor MCP (para la BD o Docker) y cualquier Cliente MCP (Cursor, Claude Code, Cline, ChatGPT) se conecta a él al instante de forma segura.

---

+ Instalación de cliente o aplicación de usuario local:
    + Claude Desktop: `https://claude.com/es/download`
+ Servidor MCP Local:
    + Node.js: `https://nodejs.org/es/download`
+ Servidores Oficiales MCP: `https://github.com/modelcontextprotocol/servers`.
+ Añadir conector MCP en Claude Desktop:
    1. ⚙️ Ir a Ajustes > Desarrollador > Servidores MCP locales
    2. Clic en `Editar configuración`.
    3. Abrir `C:\Users\bazop\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\claude_desktop_config.json`.
    4. Añadir este código:
        ```json
        {
            "mcpServers": {
                "filesystem": {
                    "command": "npx",
                    "args": [
                        "-y",
                        "@modelcontextprotocol/server-filesystem",
                        "C:\\Users\\bazop\\Desktop",
                        "C:\\Users\\bazop\\Downloads"
                    ]
                }
            }
        }
        ```
    5. Cerrar completamente `Claude Desktop` y volverlo a abrir.
    6. Ejemplo de caso de uso: Escribir el siguiente prompt:
        ```text
        Escribe un artículo sobre IA Generativa y guárdalo en el escritorio de mi equipo local
        ```
    7. Los logs de la comunicación entre `Claude Desktop` y `File System` se encuentran en la ruta: `C:\Users\bazop\AppData\Local\Claude\logs\mcp-server-filesystem.log`.

---

## Lectura: Definición de servidores MCP locales en Claude Desktop
+ Cuando Claude Desktop arranca, busca un archivo de configuración en formato **JSON** (`claude_desktop_config.json`). Dentro de este archivo puede existir una sección llamada:
    ```json
    "mcpServers": {
        ...
    }
    ```
+ Este objeto es un **diccionario de servidores MCP**, donde cada clave es un nombre identificador del servidor (por ejemplo "filesystem", "memory", "fetch", etc.) y cada valor es la definición de cómo lanzar el proceso servidor MCP local.
+ La idea es muy sencilla: cada servidor MCP es un programa ejecutable (puede ser un binario, un script Node, Python, etc.) que Claude Desktop tiene que arrancar para conectarse a él. El JSON indica qué comando ejecutar, con qué argumentos, y en qué entorno.

### Campos admitidos en la definición de un servidor
+ Cada entrada bajo "mcpServers" puede incluir los siguientes campos principales:
    ```json
    "mcpServers": {
        "nombreServidor": {
            "command": "ejecutable",
            "args": ["arg1", "arg2", "..."],
            "env": {
                "CLAVE": "valor"
            },
            "workingDirectory": "ruta/opcional"
        }
    }
    ```

1. `command` (obligatorio)
    + Es la orden o binario que Claude ejecutará para lanzar el servidor.
    + Ejemplos típicos:
        + "npx" → para servidores distribuidos como paquetes npm.
        + "python" → si el servidor está implementado en Python.
        + "./mi_servidor" → si tienes un binario compilado en la carpeta local.
2. `args` (opcional pero usualmente necesario)
    + Lista de argumentos que acompañan al comando.
    + Aquí indicas:
        + El paquete o script a ejecutar (ej: "@modelcontextprotocol/server-filesystem").
        + Rutas de carpetas (para Filesystem).
        + Flags como `-y` (para que `npx` no pida confirmación).
    + Es un array porque cada argumento debe ser un elemento separado (ej: ["-y", "@modelcontextprotocol/server-filesystem", "C:\\Users\\...\\Desktop"]).
3. `env` (opcional)
    + Permite definir variables de entorno que se pasarán al proceso del servidor.
    + Útil cuando un servidor necesita claves API, configuración regional, tokens, etc.
    + Ejemplo:
        ```json
        "env": {
            "API_KEY": "tu_clave_aqui",
            "APPDATA": "C:\\Users\\TuUsuario\\AppData\\Roaming"
        }
        ```
4. `workingDirectory` (opcional)
    + Define desde qué carpeta se lanzará el servidor (el “current working directory”).
    + Por defecto, Claude usará el directorio raíz de la aplicación, pero si tu servidor necesita ejecutarse en una ruta específica, puedes forzarla aquí.
5. (Otros posibles campos)
    + **Nombre de servidor (clave externa)**: La clave dentro de "mcpServers" no es decorativa: es el alias interno con el que Claude identifica ese servidor. Aparecerá en logs y a veces en el interfaz. Conviene que sea corto y descriptivo ("filesystem", "git", "myCustomServer").
    + **Comentarios**: JSON no permite comentarios nativos, por lo que cada entrada debe estar limpia. Si quieres documentar tu configuración, puedes mantener un README aparte o dejar comentarios en el propio repositorio del curso.

### Ejemplo completo con varios servidores
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:\\Users\\Alumno\\Desktop",
        "C:\\Users\\Alumno\\Documents"
      ]
    },
    "fetch": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-fetch"]
    },
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"],
      "env": {
        "MEMORY_DB_PATH": "C:\\Users\\Alumno\\AppData\\Roaming\\Claude\\memory.sqlite"
      }
    }
  }
}
```
+ En este ejemplo:
    + "filesystem" limita su alcance a dos carpetas concretas.
    + "fetch" no necesita argumentos adicionales, solo el paquete.
    + "memory" define una ruta específica donde almacenar la base de datos de memoria persistente, a través de una variable de entorno.

### ¿Por qué se define así?
+ El motivo de esta estructura es que Claude Desktop no “sabe” de antemano qué servidores usarás ni cómo lanzarlos.
    + Cada servidor MCP es un proceso externo que habla con Claude Desktop mediante el protocolo MCP.
    + El archivo JSON funciona como una lista de instrucciones de lanzamiento. Por cada servidor, Claude:
        1. Ejecuta el `command` indicado.
        2. Le pasa los `args` necesarios.
        3. Le añade el entorno (`env`) si se especificó.
        4. Mantiene la conexión abierta vía MCP mientras Claude se está ejecutando.
+ De este modo, la configuración es genérica y extensible: puedes añadir cualquier servidor nuevo, aunque no esté creado por Anthropic, siempre que siga el protocolo MCP.

### Buenas prácticas
+ **Un servidor, un alias claro**. Usa nombres sencillos ("git", "db", "fsTrabajo") para identificar mejor los servidores en logs.
+ **Restringe accesos**. No expongas carpetas enteras del disco en filesystem (ej. C:\\ completo) salvo que tengas una necesidad justificada.
+ **Usa `env` para secretos**. No escribas claves API directamente en args, siempre en env.
+ **Prueba manualmente**. Lanza el mismo comando en la terminal antes de ponerlo en el JSON, así detectas fallos de instalación.

### Tarea práctica
1. Edita tu archivo `claude_desktop_config.json`.
2. Añade un nuevo servidor llamado "memory" con la siguiente definición (ajusta la ruta si es necesario):
    ```json
    "memory": {
        "command": "npx",
        "args": ["-y", "@modelcontextprotocol/server-memory"],
        "env": {
            "MEMORY_DB_PATH": "C:\\Users\\TuUsuario\\AppData\\Roaming\\Claude\\memory.sqlite"
        }
    }
    ```
3. Guarda y reinicia Claude Desktop.
4. Pídele a Claude: “Recuerda que mi proyecto se llama Proyecto Fénix”. Luego inicia un nuevo hilo y pregúntale “¿Cómo se llama mi proyecto?”.
5. Observa si Claude recupera la información: habrás comprobado que el servidor `Memory` funciona.

#### Observaciones
+ Para lograr que la tarea me funcionara fue necesario:
    1. Crear la carpeta `C:\Users\bazop\AppData\Roaming\Claude`.
    2. En dicha carpeta, crear el archivo `claude_desktop_config.json`:
        ```json
        {
            "mcpServers": {
                "filesystem": {
                    "command": "npx",
                    "args": [
                        "-y",
                        "@modelcontextprotocol/server-filesystem",
                        "C:/Users/bazop/Desktop",
                        "C:/Users/bazop/Downloads"
                    ]
                },
                "memory": {
                    "command": "npx",
                    "args": [
                        "-y",
                        "@modelcontextprotocol/server-memory"
                    ],
                    "env": {
                        "MEMORY_DB_PATH": "C:/Users/bazop/AppData/Roaming/Claude/memory.sqlite"
                    }
                }
            }
        }        
        ```

---

## SQLite MCP Server
> URL: https://pypi.org/project/mcp-server-sqlite/
> Para ver BD SQLite sin mucho trauma: https://sqliteviewer.app/
+ Añadir conector en `C:\Users\bazop\AppData\Roaming\Claude\claude_desktop_config.json`
    ```json
    # Add the server to your claude_desktop_config.json
    "mcpServers": {
        "sqlite": {
            "command": "uv",
            "args": [
                "--directory",
                "parent_of_servers_repo/servers/src/sqlite",
                "run",
                "mcp-server-sqlite",
                "--db-path",
                "~/test.db"
            ]
        }
    }    
    ```
    + Ejemplo:
        ```json
        "sqlite": {
            "command": "uvx",
            "args": [
                "mcp-server-sqlite",
                "--db-path",
                "C:\\Users\\bazop\\Desktop\\Temporal\\pruebas\\tienda_videojuegos.db"
            ]
        }  
        ```
    + Instalar `uvx` desde `PowerShell`:
        ```
        powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
        ```
        > URL: https://docs.astral.sh/uv/getting-started/installation/#__tabbed_1_2

+ La solución anterior me dio problemas, esto fue lo que me funcionó:
    ```json
    "sqlite": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-server-sqlite",
        "C:/Users/bazop/Desktop/Temporal/pruebas/tienda_videojuegos.db"
      ]
    }    
    ```
+ Probar el nuevo MCP, preguntando a Clude Desktop los siguiente:
    + Lístame los usuarios que tengo dentro de la base de datos de mi tienda de venta de videojuegos.
    + Genera un reporte del número de ventas por cada uno de los clientes.

---

## Enlaces de interes
+ [Páginas de MCP Remotos](https://mcpservers.org/es/remote-mcp-servers)