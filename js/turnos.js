const especialidades = {
  "Clínica Médica": ["Lunes 10:00", "Martes 15:00", "Jueves 09:00"],
  Pediatría: ["Lunes 14:00", "Miércoles 10:30", "Viernes 13:00"],
  Dermatología: ["Martes 09:30", "Jueves 16:00"],
  Cardiología: ["Lunes 11:00", "Miércoles 13:00"],
  Ginecología: ["Martes 12:00", "Jueves 11:30"],
  Traumatología: ["Miércoles 08:00", "Viernes 10:00"],
};

let turnos = [];

// Cargar especialidades cuando se abre la página

const select = document.getElementById("especialidad");

for (let esp in especialidades) {
  const option = document.createElement("option");
  option.value = esp;
  option.textContent = esp;
  select.appendChild(option);
}

// Cuando cambia la especialidad, mostrar horarios
document.getElementById("especialidad").onchange = function () {
  const especialidad = this.value;
  const horarioSelect = document.getElementById("horario");

  // Limpiar horarios
  horarioSelect.innerHTML = '<option value="">Seleccionar horario</option>';

  if (especialidad) {
    // Obtener horarios disponibles (que no estén ocupados)
    const horariosDisponibles = especialidades[especialidad].filter(
      (horario) => {
        return !turnos.some(
          (turno) =>
            turno.especialidad === especialidad && turno.horario === horario
        );
      }
    );

    // Agregar horarios disponibles
    horariosDisponibles.forEach((horario) => {
      const option = document.createElement("option");
      option.value = horario;
      option.textContent = horario;
      horarioSelect.appendChild(option);
    });

    horarioSelect.disabled = false;
  } else {
    horarioSelect.disabled = true;
  }
};

// Función para reservar turno
function reservarTurno() {
  const nombre = document.getElementById("nombre").value.trim();
  const especialidad = document.getElementById("especialidad").value;
  const horario = document.getElementById("horario").value;
  const mensaje = document.getElementById("mensaje");

  // Validar que todos los campos estén completos
  if (!nombre || !especialidad || !horario) {
    mostrarMensaje("⚠️ Complete todos los campos", "error");
    return;
  }

  // Agregar turno a la lista
  turnos.push({
    nombre: nombre,
    especialidad: especialidad,
    horario: horario,
  });

  // Limpiar formulario
  document.getElementById("nombre").value = "";
  document.getElementById("especialidad").value = "";
  document.getElementById("horario").innerHTML =
    '<option value="">Seleccionar horario</option>';
  document.getElementById("horario").disabled = true;

  mostrarMensaje("✅ Turno confirmado", "exito");
  actualizarListaTurnos();
}

// Función para mostrar mensajes
function mostrarMensaje(texto, tipo) {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = texto;
  mensaje.className = "mensaje mensaje-" + tipo;

  // Ocultar mensaje después de 3 segundos
  setTimeout(() => {
    mensaje.textContent = "";
    mensaje.className = "";
  }, 3000);
}

// Función para cancelar turno
function cancelarTurno(index) {
  if (confirm("¿Seguro que quiere cancelar este turno?")) {
    turnos.splice(index, 1);
    actualizarListaTurnos();
    // Actualizar horarios disponibles
    document.getElementById("especialidad").onchange();
  }
}

// Función para actualizar la lista de turnos
function actualizarListaTurnos() {
  const lista = document.getElementById("listaTurnos");
  const contador = document.getElementById("contador");

  // Actualizar contador
  contador.textContent = turnos.length;

  // Limpiar lista
  lista.innerHTML = "";

  if (turnos.length === 0) {
    lista.innerHTML = `
                    <div class="turno-vacio">
                        <div class="icon">📋</div>
                        <p>No hay turnos agendados</p>
                    </div>
                `;
    return;
  }

  // Mostrar cada turno
  turnos.forEach((turno, index) => {
    const div = document.createElement("div");
    div.className = "turno-card";
    div.innerHTML = `
                    <div class="turno-info">
                        <h4>👤 ${turno.nombre}</h4>
                        <p>🏥 ${turno.especialidad}</p>
                        <p>⏰ ${turno.horario}</p>
                    </div>
                    <button class="btn-cancelar" onclick="cancelarTurno(${index})">
                        ❌ Cancelar
                    </button>
                `;
    lista.appendChild(div);
  });
}
