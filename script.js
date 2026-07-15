document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signup-form');
  const modal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  
  // Inputs
  const inputs = {
    firstName: document.getElementById('first-name'),
    lastName: document.getElementById('last-name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirm-password')
  };

  // Expresiones Regulares para Validación
  const regex = {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^\d{10}$/ // Opcional, pero si se escribe debe tener 10 dígitos
  };

  // Función para marcar un input como VÁLIDO
  function setValid(input) {
    const group = input.parentElement;
    group.classList.remove('is-invalid');
    group.classList.add('is-valid');
  }

  // Función para marcar un input como INVÁLIDO
  function setInvalid(input, customMessage = '') {
    const group = input.parentElement;
    group.classList.remove('is-valid');
    group.classList.add('is-invalid');
    
    // Si se pasa un mensaje personalizado, se actualiza el texto de error
    if (customMessage) {
      const errorText = group.querySelector('.error-text');
      if (errorText) errorText.textContent = customMessage;
    }
  }

  // Función para limpiar los estados de un input
  function clearStatus(input) {
    const group = input.parentElement;
    group.classList.remove('is-valid', 'is-invalid');
  }

  // Lógica de Validación Individual
  function validateInput(input) {
    const value = input.value.trim();

    // Si es requerido y está vacío
    if (input.hasAttribute('required') && value === '') {
      setInvalid(input, 'Este campo es obligatorio.');
      return false;
    }

    // Validación específica por ID
    if (input.id === 'email') {
      if (value !== '' && !regex.email.test(value)) {
        setInvalid(input, 'Ingresa un correo electrónico válido (ej. usuario@dominio.com).');
        return false;
      }
    }

    if (input.id === 'phone') {
      // El teléfono es opcional, pero si tiene contenido, debe cumplir el patrón
      if (value !== '' && !regex.phone.test(value)) {
        setInvalid(input, 'El número de teléfono debe tener 10 dígitos numéricos.');
        return false;
      }
    }

    if (input.id === 'password') {
      if (value.length < 8) {
        setInvalid(input, 'La contraseña debe tener al menos 8 caracteres.');
        return false;
      }
    }

    if (input.id === 'confirm-password') {
      const passwordVal = inputs.password.value;
      if (value !== passwordVal) {
        setInvalid(input, 'Las contraseñas no coinciden.');
        return false;
      }
    }

    // Si pasa todas las validaciones y tiene contenido
    if (value !== '') {
      setValid(input);
      return true;
    }

    clearStatus(input);
    return true;
  }

  // Escuchadores de eventos para validación en tiempo real
  Object.values(inputs).forEach(input => {
    // Al escribir
    input.addEventListener('input', () => {
      // Si el campo es confirmar contraseña, o si es la contraseña principal y ya hay algo en confirmar contraseña
      if (input.id === 'confirm-password' || (input.id === 'password' && inputs.confirmPassword.value !== '')) {
        validateInput(inputs.password);
        validateInput(inputs.confirmPassword);
      } else {
        validateInput(input);
      }
    });

    // Al perder el foco
    input.addEventListener('blur', () => {
      validateInput(input);
    });
  });

  // Envío del Formulario
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    let firstInvalidInput = null;

    // Validar todos los campos antes de enviar
    Object.values(inputs).forEach(input => {
      const isValid = validateInput(input);
      if (!isValid) {
        isFormValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = input;
        }
      }
    });

    if (isFormValid) {
      // Mostrar Modal de éxito con animación
      modal.classList.add('is-active');
      modal.setAttribute('aria-hidden', 'false');
      
      // Limpiar formulario y estados
      form.reset();
      Object.values(inputs).forEach(input => clearStatus(input));
    } else {
      // Efecto Shake (sacudida) en el botón o formulario para indicar error
      form.classList.add('shake');
      setTimeout(() => {
        form.classList.remove('shake');
      }, 400);

      // Enfocar el primer input inválido
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
    }
  });

  // Cerrar Modal
  closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
  });

  // Cerrar modal al hacer click fuera del contenido de la tarjeta del modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('is-active');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
});
