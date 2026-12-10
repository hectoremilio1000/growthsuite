import Link from "next/link";
import NavBar from "../components/foodbot/NavBar";
import Seo from "../components/Seo";

/**
 * Aviso de Privacidad de las apps móviles de GrowthSuite (Comandero para Android).
 * Es la URL que se declara en Google Play Console. Complementa el Aviso Integral (/privacy-policy).
 */

const sections = [
  { id: "alcance", num: "01", title: "A qué aplica" },
  { id: "responsable", num: "02", title: "Responsable y encargado" },
  { id: "datos", num: "03", title: "Datos que trata la app" },
  { id: "permisos", num: "04", title: "Permisos del dispositivo" },
  { id: "finalidades", num: "05", title: "Para qué se usan" },
  { id: "almacenamiento", num: "06", title: "Dónde se guardan y cómo viajan" },
  { id: "compartir", num: "07", title: "Con quién se comparten" },
  { id: "conservacion", num: "08", title: "Cuánto tiempo se conservan" },
  { id: "eliminacion", num: "09", title: "Eliminación de datos y derechos ARCO" },
  { id: "seguridad", num: "10", title: "Seguridad" },
  { id: "menores", num: "11", title: "Menores de edad" },
  { id: "cambios", num: "12", title: "Cambios y contacto" },
];

const Seccion = ({ id, num, title, children }) => (
  <article id={id} className="pp-article">
    <div className="pp-article-header">
      <span className="pp-num">{num}</span>
      <h2>{title}</h2>
    </div>
    {children}
  </article>
);

export default function PrivacidadApps() {
  return (
    <div>
      <Seo
        title="Aviso de Privacidad de las apps | Growthsuite"
        description="Aviso de Privacidad de las apps móviles de Growthsuite (Comandero para Android): qué datos tratan, para qué, con quién se comparten y cómo pedir su eliminación."
        path="/privacidad-apps"
      />

      <NavBar />

      <section className="pp-hero">
        <div className="fb-container">
          <div className="pp-hero-inner">
            <span className="pp-badge">Legal</span>
            <h1 className="pp-hero-title">Aviso de Privacidad de las apps</h1>
            <p className="pp-hero-sub">
              Qué datos trata la app Comandero de Growthsuite para Android, para qué los usa, con quién se comparten y cómo pedir su
              eliminación.
            </p>
            <div className="pp-hero-meta">
              <span>Última actualización: 9 de diciembre de 2026</span>
              <span className="pp-hero-dot" aria-hidden="true" />
              <span>Conforme a la LFPDPPP</span>
            </div>
          </div>
        </div>
      </section>

      <section className="fb-section" style={{ paddingTop: "2rem" }}>
        <div className="fb-container">
          <div className="pp-layout">
            <aside className="pp-sidebar">
              <nav className="pp-toc">
                <p className="pp-toc-label">Contenido</p>
                {sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="pp-toc-link">
                    <span className="pp-toc-num">{s.num}</span>
                    {s.title}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="pp-content">
              <p className="pp-intro">
                Este aviso complementa el{" "}
                <Link href="/privacy-policy" className="pp-link">
                  Aviso de Privacidad Integral
                </Link>{" "}
                de Growthsuite y describe solo lo particular de las apps móviles. Si algo no está aquí, aplica el Aviso Integral.
              </p>

              <Seccion id="alcance" num="01" title="A qué aplica">
                <p>
                  Aplica a la app <strong>Comandero de Growthsuite</strong> para Android (identificador <code>com.growthsuite.comandero</code>
                  ). Es una herramienta de trabajo para el personal de restaurantes que contratan Growthsuite (meseros, capitanes, cajeros y
                  gerentes): abrir cuentas, enviar comandas a cocina y barra, imprimir, cobrar y consultar la operación. No es una app para el
                  público en general: solo funciona en tabletas o teléfonos que el restaurante empareja con su cuenta, y cada persona entra con
                  el PIN que le asigna el restaurante. La app no permite crear cuentas desde ella.
                </p>
              </Seccion>

              <Seccion id="responsable" num="02" title="Responsable y encargado">
                <p>
                  <strong>Growthsuite</strong> es el nombre comercial de Héctor Emilio Velásquez Pérez, persona física con actividad
                  empresarial, con domicilio en Av. Baja California 275, piso 5, Hipódromo, Cuauhtémoc, 06100, Ciudad de México, y correo{" "}
                  <a href="mailto:clientes@growthsuite.com.mx" className="pp-link">
                    clientes@growthsuite.com.mx
                  </a>
                  .
                </p>
                <p>
                  Cada <strong>restaurante</strong> es responsable de los datos de sus empleados y de sus comensales que captura en la app.
                  Growthsuite los trata por cuenta del restaurante, como encargado, solo para prestarle el servicio. Growthsuite es responsable de
                  los datos técnicos de la app y del dispositivo.
                </p>
              </Seccion>

              <Seccion id="datos" num="03" title="Datos que trata la app">
                <p>
                  <strong>A) Del personal del restaurante:</strong> nombre, rol y permisos, PIN de acceso (no se guarda en texto legible),
                  turno, y el registro de lo que hace cada persona en la app (órdenes, comandas, cobros, cancelaciones, descuentos y
                  autorizaciones), que el restaurante usa para auditoría.
                </p>
                <p>
                  <strong>B) De la operación del restaurante:</strong> mesas, cuentas, productos, comandas, pagos (monto, propina y método de
                  pago) y tickets. La app no pide ni guarda números completos de tarjeta.
                </p>
                <p>
                  <strong>C) De comensales, solo si el personal los captura:</strong> nombre, teléfono y dirección de entrega para pedidos a
                  domicilio; teléfono o código de lealtad para acumular o canjear puntos; y datos fiscales (RFC, razón social, régimen,
                  código postal y correo) cuando el comensal pide factura.
                </p>
                <p>
                  <strong>D) Del dispositivo:</strong> el código de emparejamiento de la tableta con el restaurante, la versión de la app y
                  datos de diagnóstico (estado de la conexión a internet y al servidor local del restaurante, errores de impresión), que se usan
                  para soporte.
                </p>
                <p>
                  <strong>La app no recaba</strong> ubicación GPS del dispositivo, contactos, fotos, archivos, micrófono, identificador de
                  publicidad ni datos para publicidad, y no incluye herramientas de analítica o publicidad de terceros.
                </p>
              </Seccion>

              <Seccion id="permisos" num="04" title="Permisos del dispositivo">
                <ul>
                  <li>
                    <strong>Internet y red local:</strong> para hablar con los servidores de Growthsuite y, dentro del restaurante, con su
                    servidor local de comandas y sus impresoras.
                  </li>
                  <li>
                    <strong>Cámara (solo si se usa):</strong> para leer el código QR de lealtad de un comensal cuando el mesero lo activa. La
                    imagen se procesa en el dispositivo para leer el código; no se guarda ni se envía.
                  </li>
                </ul>
              </Seccion>

              <Seccion id="finalidades" num="05" title="Para qué se usan">
                <ul>
                  <li>Operar el servicio del restaurante: comandar, imprimir, cobrar, facturar, entregar a domicilio y administrar lealtad.</li>
                  <li>Controlar el acceso con PIN y permisos, y dejar registro de quién hizo cada operación.</li>
                  <li>Seguir operando sin internet a través del servidor local del restaurante y sincronizar al volver la conexión.</li>
                  <li>Dar soporte, diagnosticar fallas y mantener la seguridad del servicio.</li>
                </ul>
                <p>No usamos estos datos para publicidad ni los vendemos.</p>
              </Seccion>

              <Seccion id="almacenamiento" num="06" title="Dónde se guardan y cómo viajan">
                <ul>
                  <li>
                    <strong>En la nube de Growthsuite:</strong> la información viaja cifrada (HTTPS) y se guarda en servidores de proveedores de
                    infraestructura contratados por Growthsuite.
                  </li>
                  <li>
                    <strong>En el dispositivo:</strong> la app guarda la sesión y una copia temporal de la operación para funcionar sin internet.
                    Se borra al cerrar sesión, al desemparejar la tableta o al desinstalar la app.
                  </li>
                  <li>
                    <strong>En la red local del restaurante:</strong> la app puede enviar comandas e impresiones al servidor local y a las
                    impresoras del propio restaurante. Esa comunicación se queda dentro de la red del restaurante y no sale a internet.
                  </li>
                </ul>
              </Seccion>

              <Seccion id="compartir" num="07" title="Con quién se comparten">
                <ul>
                  <li>Con el restaurante al que pertenece la información.</li>
                  <li>Con proveedores que trabajan por cuenta de Growthsuite (alojamiento en la nube y correo), bajo obligación de confidencialidad.</li>
                  <li>Con el proveedor de facturación electrónica (PAC), solo cuando se emite una factura.</li>
                  <li>Con Google Maps, solo el texto de la dirección que se escribe para ubicar un pedido a domicilio.</li>
                  <li>Con autoridades, cuando la ley lo exija.</li>
                </ul>
              </Seccion>

              <Seccion id="conservacion" num="08" title="Cuánto tiempo se conservan">
                <p>
                  Mientras el restaurante tenga contratado el servicio y, después, el tiempo que obliguen las leyes fiscales y mercantiles (por
                  ejemplo, la información de ventas y facturas). Los datos guardados en el dispositivo se borran como se explica en la sección 06.
                </p>
              </Seccion>

              <Seccion id="eliminacion" num="09" title="Eliminación de datos y derechos ARCO">
                <p>
                  Para acceder, corregir, cancelar u oponerte al uso de tus datos (derechos ARCO), o para pedir que se elimine tu usuario y tus
                  datos de la app:
                </p>
                <ul>
                  <li>Si trabajas en un restaurante, pídelo al administrador del restaurante, que puede dar de baja tu usuario.</li>
                  <li>
                    O escribe a{" "}
                    <a href="mailto:clientes@growthsuite.com.mx?subject=Eliminar%20datos%20-%20App%20Comandero" className="pp-link">
                      clientes@growthsuite.com.mx
                    </a>{" "}
                    con el asunto «Eliminar datos – App Comandero», tu nombre y el restaurante.
                  </li>
                </ul>
                <p>
                  Respondemos en un máximo de 20 días hábiles. Podemos conservar, bloqueada, la información que la ley obligue a guardar (por
                  ejemplo, ventas y facturas) y la eliminamos al terminar ese plazo.
                </p>
              </Seccion>

              <Seccion id="seguridad" num="10" title="Seguridad">
                <p>
                  Acceso por PIN y permisos por rol, sesiones con vencimiento, tabletas emparejadas que el restaurante puede desconectar,
                  comunicación cifrada con la nube y registro de operaciones. Ningún sistema es 100 % seguro; si detectamos un incidente que
                  afecte tus datos, lo avisaremos.
                </p>
              </Seccion>

              <Seccion id="menores" num="11" title="Menores de edad">
                <p>La app es una herramienta de trabajo para personal de restaurantes y no está dirigida a menores de edad.</p>
              </Seccion>

              <Seccion id="cambios" num="12" title="Cambios y contacto">
                <p>
                  Publicaremos aquí cualquier cambio, con su fecha de actualización. Dudas:{" "}
                  <a href="mailto:clientes@growthsuite.com.mx" className="pp-link">
                    clientes@growthsuite.com.mx
                  </a>
                  .
                </p>
              </Seccion>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
