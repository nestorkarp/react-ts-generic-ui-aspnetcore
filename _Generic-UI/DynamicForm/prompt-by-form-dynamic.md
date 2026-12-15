. Construir formulario Modal para captura de datos bajo tecnología React - TypeScript - Bootstrap - React Hook Form + Zod


. La logica del formulario debe estar desacoplado  de la interfaz de usuario


. Parametros del formulario a construir

  - Título, que permite describir la funcionalidad del formulario

  - Tipos de datos admitidos
    . string 
    . number integer
    . number decimal
    . datetime dd/mm/yyyy
    . boolean
    . email


  - Rangos a Validar
    . string .............. Mínimo - Máximo   
    . number integer....... Mínimo - Máximo
    . number decimal....... Mínimo - Máximo
    . datetime ............ Mínimo - Máximo
    . boolean.............. true/false


  - Matriz que contenga:
    . Etiqueta del atributo
    . Atributo que incluya el Tipo de dato  
    . Rango a Validar 
    . Flag que determina obligatoriedad del dato
    

  - Boton Cancelar, limpia variables y  cierra formulario

  - Boton Registrar, invoca a un servicio (axios)

  