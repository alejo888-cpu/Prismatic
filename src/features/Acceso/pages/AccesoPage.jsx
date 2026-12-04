import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import garden from "../../../assets/image/Hero2.webp";
import "./acceso.css";

function AccountForm({ register = false, active, onSubmit, onChange }) {
  const [visible, setVisible] = useState(false);
  const passwordId = register ? "register-password" : "login-password";

  function submit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setVisible(false);
    onSubmit();
  }

  return (
    <form
      className={register ? "account-register" : "account-login"}
      inert={!active}
      onSubmit={submit}
      onChange={onChange}
      autoComplete="off"
    >
      {register && (
        <>
          <label className="account-name">
            Nombre completo
            <input required pattern=".*\S.*" maxLength={100} type="text" />
          </label>
          <label>
            Celular
            <input required type="tel" inputMode="numeric" pattern="3[0-9]{9}" maxLength={10} placeholder="3XXXXXXXXX" title="10 dígitos, empezando por 3" />
          </label>
          <label>
            Cédula de ciudadanía
            <input required type="text" inputMode="numeric" pattern="[0-9]+" maxLength={10} placeholder="Sin puntos" title="Solo números, sin puntos" />
          </label>
        </>
      )}
      <label>
        Correo electrónico
        <input type="email" required placeholder="nombre@ejemplo.com" />
      </label>
      <div>
        <label htmlFor={passwordId}>Contraseña</label>
        <div className="account-password">
          <input
            id={passwordId}
            type={visible ? "text" : "password"}
            required
            minLength={register ? 8 : undefined}
            aria-describedby={register ? "password-tip" : undefined}
            autoComplete="off"
          />
          <button
            type="button"
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
        {register && <small id="password-tip">Mínimo 8 caracteres.</small>}
      </div>
      <button className="account-submit" type="submit">
        {register ? "Probar registro" : "Probar ingreso"} ↗
      </button>
    </form>
  );
}

export default function AccesoPage() {
  const [register, setRegister] = useState(false);
  const [message, setMessage] = useState("");

  function chooseMode(next) {
    if (next === register) return;
    setRegister(next);
    setMessage("");
  }

  function showResult() {
    setMessage(register
      ? "Registro de prueba completado. Podrás crear tu cuenta cuando se habilite el servicio."
      : "Formulario de ingreso validado. El inicio de sesión estará disponible cuando se conecte el servicio.");
  }

  return (
    <section className="account-page" aria-labelledby="account-title">
      <div className="garden-wrap account-layout">
        <div className="account-photo">
          <img src={garden} alt="Sendero entre hojas tropicales" />
        </div>
        <div className="account-content">
          <p className="garden-label">Prismatic · Mi cuenta</p>
          <h1 className="account-title" id="account-title">
            <span inert={register}>Inicia <em>sesión.</em></span>
            <span inert={!register}>Crea tu <em>cuenta.</em></span>
          </h1>
          <div className="account-modes" data-register={register} role="group" aria-label="Opciones de acceso">
            <button type="button" aria-pressed={!register} onClick={() => chooseMode(false)}>Ingresar</button>
            <button type="button" aria-pressed={register} onClick={() => chooseMode(true)}>Crear cuenta</button>
          </div>
          <p className="account-note">Vista de prueba · Usa datos ficticios.</p>
          <div className="account-forms" key={String(register)}>
            <AccountForm active={!register} onChange={() => setMessage("")} onSubmit={showResult} />
            <AccountForm register active={register} onChange={() => setMessage("")} onSubmit={showResult} />
          </div>
          <p role="status" className="account-status">{message}</p>
          <Link className="garden-link" to="/">Continuar como visitante →</Link>
        </div>
      </div>
    </section>
  );
}
