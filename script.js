let categoriaIP = 0;

const option_a = document.getElementById("option_a");
const option_b = document.getElementById("option_b");
const option_c = document.getElementById("option_c");

const octeto1 = document.getElementById("octeto1");
const octeto2 = document.getElementById("octeto2");
const octeto3 = document.getElementById("octeto3");
const octeto4 = document.getElementById("octeto4");
const txtcuantas = document.getElementById("txtcuantas");

const cmdverificar = document.getElementById("cmdverificar");
const cmdgenerar = document.getElementById("cmdgenerar");
const cmdborrar = document.getElementById("cmdborrar");
const cmdSalir = document.getElementById("cmdSalir");

const lbldesde = document.getElementById("lbldesde");
const lblhasta = document.getElementById("lblhasta");
const lblIP = document.getElementById("lblIP");
const lblMASCARA = document.getElementById("lblMASCARA");
const lblINICIO = document.getElementById("lblINICIO");
const resultsBody = document.getElementById("results-body");

window.addEventListener("DOMContentLoaded", () => {
  DesactivarControles();
  option_a.checked = false;
  option_b.checked = false;
  option_c.checked = false;
  categoriaIP = 0;
});

function DesactivarControles() {
  octeto1.disabled = true;
  octeto2.disabled = true;
  octeto3.disabled = true;
  octeto4.disabled = true;
  txtcuantas.disabled = true;

  cmdverificar.disabled = true;
  cmdgenerar.disabled = true;
  cmdborrar.disabled = true;
}

function HabilitarOctetos() {
  octeto1.disabled = false;
  octeto2.disabled = false;
  octeto3.disabled = false;
  octeto4.disabled = false;

  octeto1.value = "";
  octeto2.value = "";
  octeto3.value = "";
  octeto4.value = "";
  txtcuantas.value = "";

  cmdverificar.disabled = false;
  octeto1.focus();
  cmdgenerar.disabled = true;
  cmdborrar.disabled = false;
  txtcuantas.disabled = true;
}

function LimpiarListas() {
  resultsBody.innerHTML = "";
}

function configurarEntrada(campoActual, campoSiguiente, limite) {
  campoActual.addEventListener("keypress", function (e) {
    const keyAscii = e.which || e.keyCode;

    if (
      !((keyAscii >= 48 && keyAscii <= 57) || keyAscii === 8 || keyAscii === 13)
    ) {
      e.preventDefault();
      alert("¡Solo se permiten números!");
      return;
    }

    if (campoActual.value.length >= 3 && keyAscii !== 8 && keyAscii !== 13) {
      e.preventDefault();
      return;
    }
  });

  campoActual.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      if (campoActual.value === "") {
        alert("Campo vacío");
      } else if (parseInt(campoActual.value) > limite) {
        alert("IP mal ingresada: Máximo permitido es " + limite);
        campoActual.value = "";
        campoActual.focus();
      } else {
        campoSiguiente.focus();
      }
    }
  });
}

configurarEntrada(octeto1, octeto2, 223);
configurarEntrada(octeto2, octeto3, 255);
configurarEntrada(octeto3, octeto4, 255);
configurarEntrada(octeto4, cmdverificar, 255);
txtcuantas.addEventListener("input", function (e) {
  let valor = e.target.value;

  if (valor.includes("-")) {
    alert("¡No se permiten números negativos ni signos!");
    e.target.value = valor.replace(/-/g, "");
    return;
  }

  if (/[a-zA-Z]/.test(valor)) {
    alert("¡Solo se permiten números, no letras!");
    e.target.value = valor.replace(/[a-zA-Z]/g, "");
    return;
  }

  if (/[^\d]/.test(valor)) {
    alert("¡No se permiten caracteres especiales ni espacios!");
    e.target.value = valor.replace(/[^\d]/g, "");
    return;
  }
});

txtcuantas.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    cmdgenerar.click();
  }
});

option_a.addEventListener("click", () => {
  categoriaIP = 1;
  lbldesde.textContent = "1.0.0.0";
  lblhasta.textContent = "126.255.255.255";
  HabilitarOctetos();
  lblIP.textContent = "";
  lblMASCARA.textContent = "";
  lblINICIO.textContent = "";
  LimpiarListas();
});

option_b.addEventListener("click", () => {
  categoriaIP = 2;
  lbldesde.textContent = "128.0.0.0";
  lblhasta.textContent = "191.255.255.255";
  HabilitarOctetos();
  lblIP.textContent = "";
  lblMASCARA.textContent = "";
  lblINICIO.textContent = "";
  LimpiarListas();
});

option_c.addEventListener("click", () => {
  categoriaIP = 3;
  lbldesde.textContent = "192.0.0.0";
  lblhasta.textContent = "223.255.255.255";
  HabilitarOctetos();
  lblIP.textContent = "";
  lblMASCARA.textContent = "";
  lblINICIO.textContent = "";
  LimpiarListas();
});

// Evento Click del Botón Verificar (cmdverificar_Click)
cmdverificar.addEventListener("click", () => {
  let o1 = parseInt(octeto1.value) || 0;
  let o2 = parseInt(octeto2.value) || 0;
  let o3 = parseInt(octeto3.value) || 0;
  let o4 = parseInt(octeto4.value) || 0;

  let minimo = 0,
    maximo = 0,
    clase = "";

  if (categoriaIP === 1) {
    minimo = 1;
    maximo = 126;
    clase = "A";
  } else if (categoriaIP === 2) {
    minimo = 128;
    maximo = 191;
    clase = "B";
  } else if (categoriaIP === 3) {
    minimo = 192;
    maximo = 223;
    clase = "C";
  }

  if (o1 < minimo || o1 > maximo) {
    alert(
      "Error: En la Clase " +
        clase +
        " el primer número debe estar entre " +
        minimo +
        " y " +
        maximo,
    );
    octeto1.value = "";
    octeto1.focus();
    return;
  }
  if (octeto2.value === "" || o2 < 0 || o2 > 255) {
    alert("Octeto 2 inválido (0-255)");
    octeto2.value = "";
    octeto2.focus();
    return;
  }
  if (octeto3.value === "" || o3 < 0 || o3 > 255) {
    alert("Octeto 3 inválido (0-255)");
    octeto3.value = "";
    octeto3.focus();
    return;
  }
  if (octeto4.value === "" || o4 < 0 || o4 > 255) {
    alert("Octeto 4 inválido (0-255)");
    octeto4.value = "";
    octeto4.focus();
    return;
  }

  alert(
    "IP " + o1 + "." + o2 + "." + o3 + "." + o4 + " validada correctamente.",
  );

  octeto1.disabled = true;
  octeto2.disabled = true;
  octeto3.disabled = true;
  octeto4.disabled = true;

  cmdborrar.disabled = false;
  cmdgenerar.disabled = false;
  txtcuantas.disabled = false;
  txtcuantas.focus();

  option_a.disabled = true;
  option_b.disabled = true;
  option_c.disabled = true;
});

// Evento Click del Botón Borrar (cmdborrar_Click)
cmdborrar.addEventListener("click", () => {
  option_a.disabled = false;
  option_b.disabled = false;
  option_c.disabled = false;

  option_a.checked = false;
  option_b.checked = false;
  option_c.checked = false;

  categoriaIP = 0;
  octeto1.value = "";
  octeto2.value = "";
  octeto3.value = "";
  octeto4.value = "";
  txtcuantas.value = "";

  lblIP.textContent = "";
  lblMASCARA.textContent = "";
  lblINICIO.textContent = "";
  lbldesde.textContent = "";
  lblhasta.textContent = "";

  cmdgenerar.disabled = true;
  cmdborrar.disabled = true;
  txtcuantas.disabled = true;
  cmdverificar.disabled = true;

  LimpiarListas();
  alert("Todo limpio. Selecciona una nueva Clase.");
});

// Evento Click del Botón Generar (cmdgenerar_Click)
cmdgenerar.addEventListener("click", () => {
  if (isNaN(txtcuantas.value) || txtcuantas.value.trim() === "") {
    alert("Ingrese un número válido de subredes.");
    txtcuantas.value = "";
    txtcuantas.focus();
    return;
  }

  let NS = parseInt(txtcuantas.value);
  if (NS <= 0) {
    alert("Ingrese un número de subredes válido (mayor a 0)");
    txtcuantas.value = "";
    txtcuantas.focus();
    return;
  }

  let n1 = parseInt(octeto1.value) || 0;
  let n2 = parseInt(octeto2.value) || 0;
  let n3 = parseInt(octeto3.value) || 0;
  let n4 = parseInt(octeto4.value) || 0;

  let hostBits = 0;
  while (Math.pow(2, hostBits) < NS) {
    hostBits++;
  }

  let cidr = 0,
    salto = 0,
    msk2 = 0;
  LimpiarListas();

  let finalO1 = n1,
    finalO2 = n2,
    finalO3 = n3,
    finalO4 = n4;

  if (categoriaIP === 1) {
    cidr = 8 + hostBits;
    salto = 256 / Math.pow(2, hostBits);
    msk2 = 256 - salto;

    for (let i = 1; i <= NS; i++) {
      let v2 = n2 + (i - 1) * salto;
      let o2 = v2 % 256;
      let o1 = n1 + Math.floor(v2 / 256);
      finalO1 = o1;
      finalO2 = o2;

      agregarFilaTabla(
        i,
        `${o1}.${o2}.${n3}.${n4}`,
        `${o1}.${o2}.${n3}.${n4 + 1}`,
        `${o1}.${o2 + (salto - 1)}.${n3}.254`,
        `${o1}.${o2 + (salto - 1)}.${n3}.255`,
        `255.${msk2}.0.0 /${cidr}`,
      );
    }
    lblIP.textContent = `${n1}.${n2}.${n3}.${n4}`;
    lblMASCARA.textContent = `255.${msk2}.0.0`;
    lblINICIO.textContent = `${finalO1}.${finalO2}.${n3}.${n4}`;
  } else if (categoriaIP === 2) {
    cidr = 16 + hostBits;
    salto = 256 / Math.pow(2, hostBits);
    msk2 = 256 - salto;

    for (let i = 1; i <= NS; i++) {
      let v3 = n3 + (i - 1) * salto;
      let o3 = v3 % 256;
      let o2 = n2 + Math.floor(v3 / 256);
      finalO2 = o2;
      finalO3 = o3;

      agregarFilaTabla(
        i,
        `${n1}.${o2}.${o3}.${n4}`,
        `${n1}.${o2}.${o3}.${n4 + 1}`,
        `${n1}.${o2}.${o3 + (salto - 1)}.254`,
        `${n1}.${o2}.${o3 + (salto - 1)}.255`,
        `255.255.${msk2}.0 /${cidr}`,
      );
    }
    lblIP.textContent = `${n1}.${n2}.${n3}.${n4}`;
    lblMASCARA.textContent = `255.255.${msk2}.0`;
    lblINICIO.textContent = `${n1}.${finalO2}.${finalO3}.${n4}`;
  } else if (categoriaIP === 3) {
    cidr = 24 + hostBits;
    salto = 256 / Math.pow(2, hostBits);
    msk2 = 256 - salto;

    for (let i = 1; i <= NS; i++) {
      let v4 = n4 + (i - 1) * salto;
      let o4 = v4 % 256;
      let o3 = n3 + Math.floor(v4 / 256);
      finalO3 = o3;
      finalO4 = o4;

      agregarFilaTabla(
        i,
        `${n1}.${n2}.${o3}.${o4}`,
        `${n1}.${n2}.${o3}.${o4 + 1}`,
        `${n1}.${n2}.${o3}.${o4 + (salto - 2)}`,
        `${n1}.${n2}.${o3}.${o4 + (salto - 1)}`,
        `255.255.255.${msk2} /${cidr}`,
      );
    }
    lblIP.textContent = `${n1}.${n2}.${n3}.${n4}`;
    lblMASCARA.textContent = `255.255.255.${msk2}`;
    lblINICIO.textContent = `${n1}.${n2}.${finalO3}.${finalO4}`;
  }
});

function agregarFilaTabla(
  cantidad,
  subred,
  primera,
  ultima,
  broadcast,
  mascara,
) {
  const row = document.createElement("tr");
  row.innerHTML = `
        <td>${cantidad}</td>
        <td>${subred}</td>
        <td>${primera}</td>
        <td>${ultima}</td>
        <td>${broadcast}</td>
        <td>${mascara}</td>
    `;
  resultsBody.appendChild(row);
}

cmdSalir.addEventListener("click", () => {
  window.close();
});
