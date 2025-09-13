document.addEventListener('DOMContentLoaded', function() {

    // Tabla de usuarios fake
    var usuarios = [
        {nombre:'Andres Godoy', email:'andres@duoc.cl', password: '123456'},
        {nombre:'Maria Perez', email:'maria@gmail.com', password: '123456'},
        {nombre:'Juan Soto', email:'juan@duoc.cl', password: '123456'}
    ];

    // crea tabla con botones editar y eliminar 
    var tbody = document.querySelector('#tablaUsuarios tbody');
    if(tbody){
        usuarios.forEach(function(u){
            var tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${u.nombre}</td>
                <td>${u.email}</td>
                <td><button onclick='eliminarFila(this)'>Eliminar</button>  
                <button onclick="window.location.href='editar.html'">Editar</button></td>
            `;
            tbody.appendChild(tr);
        });
    }

    // Header externalizado para no copiar y pegar
    var headerEl = document.querySelector('#header');

    if(headerEl){
        headerEl.innerHTML = `
            
            <div class="superiorHeader">
                <a href="principal.html"><img class="logo" src="/logo pasteleria.png" alt="logo"></a>
                <h4 class="seccion">
                    <a href="login.html">Iniciar Sesión</a> /
                    <a href="Registro.html">Regístrate</a>  
                    <a href="carrito.html"><img class="imgCarrito" src="../carrito.png" alt=""></a>
                </h4> 
                <h1>Bienvenidos a Pastelería Mil Sabores</h1>
            </div>
            
            <nav>
                <a href='principal.html'>Inicio</a> |
                <a href='index.html'>Misión y Visión</a> |
                <a href='catalogo.html'>Catálogo</a> |
                <a href='blog.html'>Blog</a>
            </nav>
        `;
    }

    // Login simulado
    var loginForm = document.getElementById('loginForm');
    if(loginForm){
        loginForm.addEventListener('submit', function(e){
            e.preventDefault();
            var email = loginForm.querySelector('input[type="email"]').value;
            var password = loginForm.querySelector('input[type="password"]').value;
            var usuarioValido = usuarios.find(function(u){ return u.email === email && u.password === password; });
            if(usuarioValido){
                alert('Usuario logueado');
                window.location.href = 'index.html';
            } else {
                alert('Correo o contraseña incorrecta');
            }
        });
    }

    // Filtrado de productos
    function filtrarProductos() {
        var categoriaSeleccionada = document.getElementById('categoria') ? document.getElementById('categoria').value : 'todos';
        var tipoSeleccionado = document.getElementById('tipo') ? document.getElementById('tipo').value : 'todos';
        var saborSeleccionado = document.getElementById('Sabores') ? document.getElementById('Sabores').value : 'todos';

        var productos = document.querySelectorAll('.catalogo-card');

        productos.forEach(function(producto) {
            var categorias = [];
            if (producto.dataset.categoria) {
                categorias = producto.dataset.categoria.split(',').map(function(c){ return c.trim(); });
            }

            var tipos = [];
            if (producto.dataset.tipo) {
                tipos = producto.dataset.tipo.split(',').map(function(t){ return t.trim(); });
            }

            var sabores = [];
            if (producto.dataset.sabores) {
                sabores = producto.dataset.sabores.split(',').map(function(s){ return s.trim(); });
            }

            // Validar categoría
            var coincideCategoria = false;
            if (categoriaSeleccionada === 'todos') {
                coincideCategoria = true;
            } else {
                if (categorias.includes(categoriaSeleccionada)) {
                    coincideCategoria = true;
                }
            }

            // Validar tipo
            var coincideTipo = false;
            if (tipoSeleccionado === 'todos') {
                coincideTipo = true;
            } else {
                if (tipos.includes(tipoSeleccionado)) {
                    coincideTipo = true;
                }
            }

            // Validar sabor
            var coincideSabor = false;
            if (saborSeleccionado === 'todos') {
                coincideSabor = true;
            } else {
                if (sabores.includes(saborSeleccionado)) {
                    coincideSabor = true;
                }
            }

            // Mostrar u ocultar producto
            if (coincideCategoria && coincideTipo && coincideSabor) {
                producto.style.display = 'block';
            } else {
                producto.style.display = 'none';
            }
        });
    }

    // Detectar cambios en los select
    var selectCategoria = document.getElementById('categoria');
    var selectTipo = document.getElementById('tipo');
    var selectSabores = document.getElementById('Sabores');

    if(selectCategoria) selectCategoria.addEventListener('change', filtrarProductos);
    if(selectTipo) selectTipo.addEventListener('change', filtrarProductos);
    if(selectSabores) selectSabores.addEventListener('change', filtrarProductos);

});

// Función para eliminar filas de la tabla
function eliminarFila(btn){
    btn.closest('tr').remove();
}

// Función para guardar reseñas
function guardarResena(){
    var textarea = document.querySelector('textarea');
    var resenasDiv = document.getElementById('resenas');
    if(textarea.value.trim() !== ''){
        var p = document.createElement('p');
        p.textContent = textarea.value;
        resenasDiv.appendChild(p);
        textarea.value = '';
    }
}

function recalcularCarrito(){
    var filas = document.querySelectorAll(".tableCarrito tr");
    var subtotal = 0;

    filas.forEach(function(fila) {
        var cantidad = fila.querySelector('input[type="number"]');
        var precio = fila.querySelector('.precio');
        if (cantidad && precio) {
            var precioUnitario = precio.textContent.replace("$", "").replace(/\./g, "").trim();
            precioUnitario = parseInt(precioUnitario);

            subtotal += precioUnitario * parseInt(cantidad.value);
        }
    });

    var subtotalEl = document.getElementById("subtotal");
    var totalEl = document.getElementById("total");
    var codigoInput = document.querySelector('input[placeholder="Ingrese Codigo"]');
    var total = subtotal;

    // Aplicar descuento si el código es DUOC
    if(codigoInput && codigoInput.value.trim().toUpperCase() === "DUOC"){
        total = subtotal * 0.9;
    }

    total += 3000;

    if(subtotalEl) subtotalEl.textContent = "Subtotal: $" + subtotal.toLocaleString("es-CL");
    if(totalEl) totalEl.textContent = "Total: $" + Math.round(total).toLocaleString("es-CL");
}

// Función para vaciar el carrito
function vaciarCarro(btn){
    btn.closest('div').remove();
}



//formulario de registro

document.getElementById("registroForm").addEventListener("submit", function(e){
  e.preventDefault()

  const edad = parseInt(document.getElementById("edad").value)
  const codigo = document.getElementById("codigo").value.trim().toUpperCase()
  const correo = document.getElementById("correo").value.trim()
  const fechaNacimiento = new Date(document.getElementById("fechaNacimiento").value)

  let beneficios =[]

  if(edad >=50){
    beneficios.push("descuento del 50% en todos los productos")
  }

  if(codigo ==="FELICES50"){
    beneficios.push("10% de descuento de por vida")
  }

  const hoy = new Date()
  if(correo.endsWith("@duocuc.cl")){
    beneficios.push("15% de descuento usando tu correo institucional")
    if(hoy.getDate() === fechaNacimiento.getDate() && hoy.getMonth() === fechaNacimiento.getMonth()){
      beneficios.push("felicidades recibes una torta gratis por tu cumple")
    }
  }

  const divBeneficios = document.getElementById("beneficios")
  divBeneficios.style.color = "red"
  divBeneficios.style.marginTop ="10px"
  divBeneficios.style.fontWeight ="bold"

  if(beneficios.length > 0){
    divBeneficios.textContent = beneficios.join(" | ")
  }else{
    divBeneficios.textContent = "registrado no hay beneficios especiales"
  }
})


//validaciones benjamin registro:
 function validarCorreo(txtCorreo) {
            if (txtCorreo == '') {
                document.getElementById("correo_vacio").style.display = 'block';
                return false;
            } else {
                document.getElementById("correo_vacio").style.display = 'none';
                return true;
            }
        }
        function validarFecha(fecha) {
            if (fecha == '') {
                document.getElementById("fecha_vacio").style.display = 'block';
                return false;
            } else {
                document.getElementById("fecha_vacio").style.display = 'none';
                return true;
            }
        }

        function obtenerBeneficio(edad, codigo, correo) {
            var beneficios = [];

            if (edad >= 50) {
                beneficios.push("50% de descuento por ser mayor de 50 años");
            }
            if (codigo === "FELICES50") {
                beneficios.push("10% de descuento de por vida con código FELICES50");
            }
            if (correo.endsWith("@duocuc.cl")) {
                beneficios.push(" torta gratis el día de tu cumpleaños ");
            }

            if (beneficios.length === 0) {
                return "sin descuento";
            }
            return beneficios.join(", ");
        }

        function registrar() {
            var correo = document.getElementById("correo").value.trim().toLowerCase();
            var edad = document.getElementById("edad").value.trim();
            var codigo = document.getElementById("codigo").value.trim().toUpperCase();

            if (!validarCorreo(correo)) {
                document.getElementById("resultado").innerHTML = "";
                return;
            }

            document.getElementById("resultado").textContent =
                "registro exitoso. beneficio: " + obtenerBeneficio(Number(edad) || 0, codigo, correo);
        }
