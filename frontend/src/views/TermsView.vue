<template>
    <div class="terms-container">
        <header class="terms-header">
            <h1>Términos de Uso</h1>
            <p class="update-date">Última actualización: 08/09/2025</p>
        </header>

        <section class="terms-section">
            <h2>1. Aceptación de los términos</h2>
            <p>
                Al acceder, registrarte o utilizar Colaborapp aceptas quedar sujeto a estos Términos de Uso
                y a nuestra Política de Privacidad.
            </p>
        </section>

        <section class="terms-section">
            <h2>2. Descripción del servicio</h2>
            <p>
                Colaborapp es una plataforma en línea que permite la gestión de proyectos colaborativos
                mediante tableros, listas y tareas compartidas entre usuarios.
            </p>
        </section>

        <section class="terms-section">
            <h2>3. Registro y cuentas</h2>
            <ul>
                <li>El usuario es responsable de la veracidad de la información que proporciona al registrarse.</li>
                <li>No está permitido crear cuentas falsas, duplicadas o suplantar la identidad de terceros.</li>
                <li>Cada usuario es responsable de mantener la confidencialidad de sus credenciales.</li>
            </ul>
        </section>

        <section class="terms-section">
            <h2>4. Uso permitido</h2>
            <ul>
                <li>Utilizar Colaborapp únicamente con fines legales y conforme a estos Términos.</li>
                <li>No intentar acceder, manipular o alterar el código fuente, base de datos o sistemas de seguridad.
                </li>
                <li>No utilizar la plataforma para compartir contenido ilegal, ofensivo o que infrinja derechos de
                    terceros.</li>
            </ul>
        </section>

        <section class="terms-section">
            <h2>5. Colaboración y contenido</h2>
            <p>
                Los tableros, listas y tareas creadas son responsabilidad exclusiva de los usuarios que los generan.
                El propietario de un tablero podrá gestionar los permisos de colaboradores, incluyendo su eliminación.
                Colaborapp no se hace responsable del contenido compartido entre usuarios.
            </p>
        </section>

        <section class="terms-section">
            <h2>6. Privacidad y datos</h2>
            <p>
                La información personal de los usuarios será tratada conforme a la Política de Privacidad,
                que forma parte integral de estos Términos.
            </p>
        </section>

        <section class="terms-section">
            <h2>7. Limitación de responsabilidad</h2>
            <p>
                Colaborapp se ofrece “tal cual”, sin garantías de disponibilidad continua o libre de errores.
                No nos hacemos responsables de pérdidas, daños o perjuicios derivados del uso de la plataforma.
            </p>
        </section>

        <section class="terms-section">
            <h2>8. Modificaciones</h2>
            <p>
                Nos reservamos el derecho de modificar estos Términos en cualquier momento.
                Los cambios se notificarán dentro de la aplicación o en el sitio web.
            </p>
        </section>

        <section class="terms-section">
            <h2>9. Contacto</h2>
            <p>
                Si tienes dudas sobre estos Términos, puedes escribirnos a:
                <strong>soporte@colaborapp.com</strong>
            </p>
        </section>

        <footer class="terms-footer">
            <router-link to="/register" class="btn-back">⬅ Volver</router-link>
        </footer>
    </div>
</template>

<script>
export default {
    name: "TermsView",
};
</script>

<style scoped>
.terms-container {
    max-width: 800px;
    margin: auto;
    padding: 2rem;
    line-height: 1.6;
    font-family: Arial, sans-serif;
}

.terms-header {
    text-align: center;
    margin-bottom: 2rem;
}

.update-date {
    font-size: 0.9rem;
    color: gray;
}

.terms-section {
    margin-bottom: 1.5rem;
}

.terms-section h2 {
    color: #333;
    margin-bottom: 0.5rem;
}

ul {
    list-style: disc;
    margin-left: 2rem;
}

.terms-footer {
    text-align: center;
    margin-top: 2rem;
}

.btn-back {
    display: inline-block;
    background: #007bff;
    color: white;
    padding: 0.6rem 1.2rem;
    border-radius: 8px;
    text-decoration: none;
}

.btn-back:hover {
    background: #0056b3;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #C9B0F5;
  padding: 1rem 2rem;
  height: 2.5rem;
}

.header h1 {
  margin: 0;
  font-size: 1.8rem;
}

.auth-buttons {
  display: flex;
  gap: 1rem;
}

.btn-sign-in,
.btn-sign-up {
  padding: 0.4rem 1rem;
  border: none;
  border-radius: 999px;
  font-weight: bold;
  cursor: pointer;
}

.btn-sign-in {
  background-color: white;
  color: black;
}

.btn-sign-up {
  background-color: #4b0082;
  color: white;
}
</style>
