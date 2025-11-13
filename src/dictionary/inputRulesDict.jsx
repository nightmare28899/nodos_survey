export const inputRules = [
  {
    // el campo es requerido
    value: "required",
    label: "Campo Requerido",
    rule: { required: true, message: "Este campo es obligatorio" },
  },

  {
    // solo caracteres numericos
    value: "onlyNumbers",
    label: "Solo números",
    rule: { pattern: /^\d+$/, message: "Solo se permiten números." },
  },

  {
    //numeros con decimales
    value: "onlyDecimals",
    label: "Números con decimales",
    rule: {
      pattern: /^[0-9]*\.?[0-9]*$/,
      message: "Solo se permiten números enteros o decimales positivos.",
    },
  },

  {
    //no admite emojis
    value: "No-emojis",
    label: "No emojis",
    rule: {
      pattern: /^[^\p{Emoji}\p{Extended_Pictographic}]+$/u,
      message: "No se permiten emojis.",
    },
  },

  {
    // solo letras
    value: "onlyletters",
    label: "Solo letras",
    rule: {
      pattern: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/,
      message: "Solo se permiten letras.",
    },
  },

  {
    // Validar formato de curp
    value: "onlyCURP",
    label: "Si es curp",
    rule: {
      pattern:
        /^([A-Z][AEIOUX][A-Z]{2}\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])[HM](?:AS|B[CS]|C[CLMSH]|D[FG]|G[TR]|HG|JC|M[CNS]|N[ETL]|OC|PL|Q[TR]|S[PLR]|T[CSL]|VZ|YN|ZS)[B-DF-HJ-NP-TV-Z]{3}[A-Z\d])(\d)$/i,
      message: "No cumple con el formato de CURP.",
    },
  },

  {
    // Validar formato correo electrónico
    value: "onlyemail",
    label: "Si es Correo electrónico",
    rule: {
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: "Formato de correo electrónico invalido.",
    },
  },

  {
    //no adminite caracteres raros
    value: "onlynumbers-letters",
    label: "Solo caracteres alfanumericos",
    rule: { pattern: /^[a-zA-Z0-9]+$/, message: "Solo letras y números." },
  },

  {
    //limita 10 numeros para los telefonos
    value: "onlyphone",
    label: "Si es celular",
    rule: {
      pattern: /^\d{1,10}$/,
      message: "No es un número de celular valido.",
    },
  },

  {
    //limita cadenas de texto a 100 caracteres
    value: "onlylargetext",
    label: "Si es texto largo",
    rule: {
      pattern: /^[a-zA-Z@#¡!$%&*?¿.,´:;_\-()+=[\]{}<>]{1,100}$/,
      message: "Excedió el limite de caracteres.",
    },
  },
];
