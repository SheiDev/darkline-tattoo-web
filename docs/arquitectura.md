# Arquitectura de Darkline

Este diagrama muestra el despliegue previsto en Railway. La aplicación también puede ejecutarse localmente.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Trebuchet MS, Verdana, sans-serif","fontSize":"20px","primaryTextColor":"#10243b","textColor":"#eaf4ff","lineColor":"#91b9df","edgeLabelBackground":"#173b63","clusterBkg":"#14283e","clusterBorder":"#4c8bc4"},"flowchart":{"nodeSpacing":55,"rankSpacing":70,"padding":24,"diagramPadding":4}}}%%
flowchart LR
    subgraph railway["Railway · Darkline"]
        web{{"Servicio web<br/>Node.js + Express<br/>React y API"}}
        db[("PostgreSQL<br/>Contenido y citas")]
        fotos[["Volumen de imágenes<br/>Archivos subidos"]]
        web -->|"<span style='font-size:24px'>Consultas y cambios</span>"| db
        web -->|"<span style='font-size:24px'>Guarda y lee imágenes</span>"| fotos
    end

    repo[/"GitHub<br/>Código de Darkline"/] -->|"<span style='font-size:24px'>Despliegue</span>"| web
    visitante(["Visitantes y administrador"]) -->|"<span style='font-size:24px'>URL o dominio</span>"| web
    web ==>|"Correo de recuperación"| smtp(["Proveedor SMTP"])

    classDef servicio fill:#ffd43b,stroke:#9a7000,color:#172235,stroke-width:3px;
    classDef datos fill:#d5eaff,stroke:#2265a4,color:#10243b,stroke-width:2px;
    classDef archivos fill:#cceeea,stroke:#257b76,color:#103b39,stroke-width:2px;
    classDef externo fill:#173b63,stroke:#35618b,color:#ffffff,stroke-width:2px;
    class web servicio;
    class db datos;
    class fotos archivos;
    class repo,visitante,smtp externo;
    style railway fill:#14283e,stroke:#4c8bc4,stroke-width:2px,color:#ffffff;
    linkStyle 4 stroke:#ffd43b,stroke-width:3px;
```

## Qué hace cada parte

- **GitHub** conserva el código y permite desplegar cambios desde la rama conectada.
- **Servicio web** entrega la interfaz React compilada y atiende las peticiones de la API.
- **PostgreSQL** guarda los datos del estudio, las citas y la información de las imágenes.
- **Volumen de imágenes** conserva los archivos subidos entre reinicios. La ruta se define con `UPLOADS_DIR`.
- **SMTP** entrega los correos de recuperación de contraseña mediante un proveedor externo.

## Antes de publicar

1. Crear el servicio web y PostgreSQL en Railway.
2. Conectar el servicio web a PostgreSQL mediante `DATABASE_URL`.
3. Configurar un volumen persistente para las imágenes y apuntar `UPLOADS_DIR` a su ruta.
4. Configurar el correo y comprobar la disponibilidad con `/health`.
5. Probar la página pública, las citas y la carga de imágenes en escritorio y móvil.

Los límites de los planes de Railway pueden afectar al número de volúmenes disponibles. Revisarlos antes de elegir el plan. Los pagos quedan pendientes hasta contar con la plataforma correspondiente.
