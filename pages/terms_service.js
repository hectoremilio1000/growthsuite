import Link from "next/link";
import NavBar from "../components/foodbot/NavBar";
import Seo from "../components/Seo";

const sections = [
  { id: "partes", num: "01", title: "Partes y aceptación" },
  { id: "definiciones", num: "02", title: "Definiciones" },
  { id: "suscripcion", num: "03", title: "Suscripción, planes y módulos" },
  { id: "pagos", num: "04", title: "Pagos y facturación" },
  { id: "cuentas", num: "05", title: "Cuentas y usuarios" },
  { id: "modulos", num: "06", title: "Condiciones por módulo" },
  { id: "directorios", num: "07", title: "Google, reservas y directorios" },
  { id: "datos", num: "08", title: "Datos del restaurante y de sus clientes" },
  { id: "terceros", num: "09", title: "Servicios de terceros" },
  { id: "uso", num: "10", title: "Uso aceptable" },
  { id: "propiedad", num: "11", title: "Propiedad intelectual" },
  { id: "disponibilidad", num: "12", title: "Disponibilidad y soporte" },
  { id: "responsabilidad", num: "13", title: "Limitación de responsabilidad" },
  { id: "vigencia", num: "14", title: "Vigencia y cancelación" },
  { id: "cambios", num: "15", title: "Cambios a los términos" },
  { id: "ley", num: "16", title: "Ley aplicable" },
  { id: "contacto", num: "17", title: "Contacto" },
];

const modules = [
  {
    name: "Punto de Venta, Caja, Comandero y Monitor de comandas",
    text: "Registro de órdenes, cuentas, cobros, cortes y envio a cocina o barra. El Restaurante es responsable de capturar correctamente precios, impuestos, propinas y formas de pago, y de revisar sus cortes. Cuando se instala el servicio local (Edge), el equipo y la red del Restaurante deben mantenerse encendidos y en buen estado para que funcione sin internet.",
  },
  {
    name: "Control y asistente por WhatsApp",
    text: "Consultas, autorizaciones, inventarios y reportes desde WhatsApp. Las acciones que se autorizan desde WhatsApp tienen el mismo efecto que si se hicieran en la plataforma. El Restaurante debe cuidar quien tiene acceso al número autorizado.",
  },
  {
    name: "Pedidos automáticos con IA",
    text: "Los pedidos que los clientes hacen por WhatsApp entran al Punto de Venta. El asistente puede equivocarse al interpretar un mensaje; el Restaurante revisa y confirma los pedidos antes de prepararlos y es responsable de lo que entrega y cobra.",
  },
  {
    name: "Delivery propio y seguimiento",
    text: "Asignación de repartidores y seguimiento en tiempo real. El Restaurante es responsable de sus repartidores, sus vehículos, sus zonas y tarifas de envio, y de la entrega al cliente.",
  },
  {
    name: "Página web",
    text: "Growthsuite diseña, aloja y publica el sitio del Restaurante con su menú, fotos, reservas y pedidos. El dominio es del Restaurante; Growthsuite lo configura con su autorización. El Restaurante garantiza que tiene derecho a usar los textos, logotipos y fotos que entrega.",
  },
  {
    name: "Reservaciones",
    text: "Página y widget de reservas, confirmaciones, recordatorios, lista de espera y plano de mesas. Growthsuite recibe y registra las reservas a nombre del Restaurante, que decide su disponibilidad, horarios, políticas de cancelación y anticipos, y es responsable de atender a sus comensales.",
  },
  {
    name: "Rewards (lealtad) y QR en la cuenta",
    text: "Programas de puntos, cashback, cupones y encuestas de servicio. El Restaurante define las reglas y beneficios y es responsable de cumplirlos frente a sus clientes.",
  },
  {
    name: "Facturación electrónica (CFDI)",
    text: "Emisión de facturas a los clientes del Restaurante a través de un proveedor autorizado de certificación. El Restaurante es responsable de sus datos fiscales, certificados de sello digital y de lo que factura; Growthsuite no presta servicios contables ni fiscales.",
  },
  {
    name: "Marketing y anuncios",
    text: "Configuración y seguimiento de campañas en Meta, Google, TikTok y otras plataformas, y medición de reservas y ventas atribuidas. El presupuesto de anuncios lo paga el Restaurante directamente a cada plataforma salvo acuerdo distinto. Los resultados de una campaña no están garantizados.",
  },
  {
    name: "Reclutamiento, checklist operativo y control de asistencia",
    text: "Publicación de vacantes, filtro de candidatos, tareas por puesto y registro de entradas y salidas. La decisión de contratar, la relación laboral y el pago de nómina corresponden siempre al Restaurante.",
  },
  {
    name: "Inventarios, compras y reportes",
    text: "Recetas, existencias, compras, mermas y reportes. Los resultados dependen de la información que captura el Restaurante; Growthsuite no responde por diferencias de inventario causadas por capturas incompletas o incorrectas.",
  },
];

function Article({ id, num, title, children }) {
  return (
    <article id={id} className="pp-article">
      <div className="pp-article-header">
        <span className="pp-num">{num}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </article>
  );
}

export default function TermsOfService() {
  return (
    <div>
      <Seo
        title="Términos y Condiciones del Servicio | Growthsuite"
        description="Términos y Condiciones del Servicio de Growthsuite: suscripción, pagos, módulos, reservas, publicación en Google y directorios, datos y cancelación."
        path="/terms_service"
      />

      <NavBar />

      <section className="pp-hero">
        <div className="fb-container">
          <div className="pp-hero-inner">
            <span className="pp-badge">Legal</span>
            <h1 className="pp-hero-title">
              Términos y Condiciones del Servicio
            </h1>
            <p className="pp-hero-sub">
              Estas son las reglas de la relación entre Growthsuite y cada
              restaurante que contrata la plataforma: que incluye cada módulo,
              como se paga, que autoriza el restaurante y como se cancela.
            </p>
            <div className="pp-hero-meta">
              <span>Última actualización: 1 de diciembre de 2026</span>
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
                Estos Términos y Condiciones (los &ldquo;Términos&rdquo;) rigen
                el uso de la plataforma, las aplicaciones, los sitios web y los
                servicios de Growthsuite (los &ldquo;Servicios&rdquo;). Junto con
                la cotización o plan contratado y el{" "}
                <Link href="/privacy-policy" className="pp-link">
                  Aviso de Privacidad
                </Link>
                , forman el acuerdo completo entre las partes.
              </p>

              <Article id="partes" num="01" title="Partes y aceptación">
                <p>
                  Los Servicios los presta Growthsuite, nombre comercial de Héctor
                  Emilio Velásquez Pérez, persona física con actividad
                  empresarial, con domicilio en Av. Baja California 275, piso 5,
                  Hipódromo, Cuauhtémoc, 06100, Ciudad de México
                  (&ldquo;Growthsuite&rdquo;). Los contrata la persona física o
                  moral que opera uno o varios restaurantes (el
                  &ldquo;Restaurante&rdquo;).
                </p>
                <p>
                  El Restaurante acepta estos Términos cuando ocurre cualquiera de
                  estas cosas: los acepta por escrito o por un medio electrónico
                  (casilla, correo o mensaje), paga cualquier periodo de la
                  suscripción o usa los Servicios. Quien acepta declara que tiene
                  facultades para obligar al Restaurante.
                </p>
              </Article>

              <Article id="definiciones" num="02" title="Definiciones">
                <ul>
                  <li>
                    <strong>Plataforma:</strong> el software de Growthsuite y
                    todas sus aplicaciones (Admin, Caja, Comandero, Monitor,
                    Centro, Repartidor y las que se agreguen).
                  </li>
                  <li>
                    <strong>Módulo:</strong> cada función que se activa por
                    separado dentro de la Plataforma (por ejemplo, Reservaciones o
                    Facturación).
                  </li>
                  <li>
                    <strong>Usuario:</strong> cada persona a quien el Restaurante
                    da acceso (dueños, gerentes, cajeros, meseros, repartidores).
                  </li>
                  <li>
                    <strong>Comensal:</strong> el cliente final del Restaurante
                    que reserva, ordena, paga o participa en su programa de
                    lealtad.
                  </li>
                  <li>
                    <strong>Directorios:</strong> Google (Búsqueda, Maps, Perfil
                    de Negocio y Actions Center), Apple Maps, Bing, Yelp,
                    Tripadvisor, OpenTable, Foursquare, redes sociales y servicios
                    similares.
                  </li>
                </ul>
              </Article>

              <Article
                id="suscripcion"
                num="03"
                title="Suscripción, planes y módulos"
              >
                <p>
                  El Restaurante contrata una suscripción por sucursal con los
                  Módulos que indica su plan o cotización. Growthsuite activa esos
                  Módulos y puede agregar funciones nuevas sin costo extra o
                  ofrecer Módulos nuevos con su propio precio, que el Restaurante
                  decide si contrata.
                </p>
                <p>
                  El equipo (tabletas, impresoras, computadoras, lectores) se
                  vende o renta por separado y tiene su propia garantía, la del
                  fabricante, salvo que la cotización diga otra cosa.
                </p>
              </Article>

              <Article id="pagos" num="04" title="Pagos y facturación">
                <ul>
                  <li>
                    La suscripción se paga por adelantado en el periodo que indica
                    el plan (mensual o anual) y se renueva sola al terminar cada
                    periodo, salvo que el Restaurante la cancele.
                  </li>
                  <li>
                    Los precios no incluyen IVA. Growthsuite emite la factura
                    (CFDI) correspondiente a cada pago.
                  </li>
                  <li>
                    Si un pago no se recibe, Growthsuite avisa al Restaurante y,
                    pasados 10 días naturales, puede suspender los Módulos hasta
                    que se regularice. La suspensión no borra la información.
                  </li>
                  <li>
                    Los cambios de precio se avisan con al menos 30 días de
                    anticipación y aplican a partir del siguiente periodo.
                  </li>
                  <li>
                    Los periodos pagados no son reembolsables, salvo error de
                    cobro o lo que disponga la ley.
                  </li>
                </ul>
              </Article>

              <Article id="cuentas" num="05" title="Cuentas y usuarios">
                <p>
                  El Restaurante crea y administra a sus Usuarios, sus roles,
                  permisos y PIN. Todo lo que se haga con la cuenta o el PIN de un
                  Usuario se considera hecho por el Restaurante. El Restaurante
                  debe dar de baja a quien deje de trabajar con el y avisar a
                  Growthsuite de inmediato si sospecha un acceso no autorizado.
                </p>
              </Article>

              <Article id="modulos" num="06" title="Condiciones por módulo">
                <p>
                  Además de lo general, cada Módulo contratado tiene estas
                  condiciones:
                </p>
                {modules.map((m) => (
                  <div key={m.name} style={{ marginBottom: "1rem" }}>
                    <h3>{m.name}</h3>
                    <p>{m.text}</p>
                  </div>
                ))}
              </Article>

              <Article
                id="directorios"
                num="07"
                title="Google, reservas y directorios"
              >
                <p>
                  Cuando el Restaurante contrata la Página web, Reservaciones,
                  Pedidos o Marketing, autoriza a Growthsuite a:
                </p>
                <ul>
                  <li>
                    Publicar a nombre del Restaurante su página de reservas, de
                    pedidos y su menú en Google y en otros Directorios, incluso
                    como proveedor o socio de reservas de esas plataformas (por
                    ejemplo, Google Actions Center), y recibir y administrar en
                    línea las reservas y pedidos que lleguen por ahi.
                  </li>
                  <li>
                    Crear, reclamar, verificar y administrar las fichas del
                    Restaurante en los Directorios, con cuentas de Growthsuite o
                    como administrador de las cuentas del Restaurante, y mantener
                    en ellas los mismos datos de su sitio web (nombre, dirección,
                    teléfono, horario, fotos y enlaces).
                  </li>
                  <li>
                    Agregar a los enlaces parametros de medición para saber
                    cuántas visitas, reservas y ventas trae cada Directorio.
                  </li>
                </ul>
                <p>
                  Las fichas y las reseñas son del Restaurante. Growthsuite nunca
                  compra, inventa ni publica reseñas falsas. Al terminar la
                  relación, Growthsuite transfiere al Restaurante la
                  administración de las fichas que haya creado o reclamado y deja
                  de recibir reservas a su nombre. El Restaurante puede retirar
                  esta autorización en cualquier momento por escrito; desde ese
                  momento Growthsuite deja de publicarlo en los Directorios.
                </p>
              </Article>

              <Article
                id="datos"
                num="08"
                title="Datos del restaurante y de sus clientes"
              >
                <p>
                  La información del Restaurante (ventas, menús, inventarios,
                  reportes) y la de sus Comensales (reservas, pedidos, datos de
                  contacto, lealtad) es del Restaurante. Respecto de los datos de
                  sus Comensales, el Restaurante es el responsable y Growthsuite
                  actua como encargado: los trata solo para prestar los Servicios
                  y conforme a las instrucciones del Restaurante, sin venderlos ni
                  compartirlos con otros restaurantes.
                </p>
                <p>
                  El Restaurante debe tener su propio aviso de privacidad para sus
                  Comensales. Growthsuite puede usar información agregada y
                  anónima (que no identifica al Restaurante ni a ninguna persona)
                  para mejorar la Plataforma. El tratamiento de datos personales
                  se rige por el{" "}
                  <Link href="/privacy-policy" className="pp-link">
                    Aviso de Privacidad
                  </Link>
                  .
                </p>
              </Article>

              <Article id="terceros" num="09" title="Servicios de terceros">
                <p>
                  Algunos Módulos funcionan con servicios de terceros: WhatsApp y
                  Meta, Google, TikTok, proveedores de certificación de facturas,
                  procesadores de pago (por ejemplo, Mercado Pago), plataformas de
                  delivery (Rappi, Uber Eats, DiDi Food), proveedores de nube y
                  los Directorios. Cada uno tiene sus propios términos, costos y
                  reglas, que el Restaurante acepta al conectarlos. Growthsuite no
                  responde por caídas, cambios o decisiones de esos terceros, como
                  el rechazo de una ficha o la suspensión de una cuenta de
                  anuncios.
                </p>
              </Article>

              <Article id="uso" num="10" title="Uso aceptable">
                <p>El Restaurante y sus Usuarios no deben:</p>
                <ul>
                  <li>Usar los Servicios para actividades ilegales o engañosas.</li>
                  <li>
                    Enviar mensajes masivos no solicitados ni publicar
                    información falsa en los Directorios.
                  </li>
                  <li>
                    Intentar acceder a cuentas o datos de otros restaurantes, ni
                    copiar, revender o desarmar la Plataforma.
                  </li>
                </ul>
                <p>
                  Growthsuite puede suspender un acceso que incumpla esto,
                  avisando al Restaurante.
                </p>
              </Article>

              <Article id="propiedad" num="11" title="Propiedad intelectual">
                <p>
                  La Plataforma, su código, diseños y marcas son de Growthsuite. El
                  Restaurante recibe una licencia de uso no exclusiva mientras su
                  suscripción este vigente. Las marcas, logotipos, fotos, textos y
                  dominio del Restaurante siguen siendo suyos; autoriza a
                  Growthsuite a usarlos solo para prestar los Servicios y, si lo
                  acepta, para mencionarlo como cliente.
                </p>
              </Article>

              <Article
                id="disponibilidad"
                num="12"
                title="Disponibilidad y soporte"
              >
                <p>
                  Growthsuite hace esfuerzos razonables para que la Plataforma
                  este disponible todo el tiempo y avisa con anticipación los
                  mantenimientos programados. El soporte se da por WhatsApp y
                  correo en el horario publicado. La operación sin internet solo
                  está disponible donde se instaló el servicio local (Edge) y en
                  las funciones que este cubre.
                </p>
              </Article>

              <Article
                id="responsabilidad"
                num="13"
                title="Limitación de responsabilidad"
              >
                <p>
                  Growthsuite no responde por pérdidas indirectas, como ventas
                  no realizadas o daños a la reputación, ni por fallas de
                  internet, energía, equipos del Restaurante o de terceros. Su
                  responsabilidad total por cualquier reclamo se limita al monto
                  pagado por el Restaurante en los 3 meses anteriores al hecho
                  que lo origina. Esto no aplica a dolo o a lo que la ley no
                  permita limitar.
                </p>
              </Article>

              <Article id="vigencia" num="14" title="Vigencia y cancelación">
                <ul>
                  <li>
                    El Restaurante puede cancelar en cualquier momento avisando
                    por escrito; la cancelación surte efecto al terminar el
                    periodo ya pagado.
                  </li>
                  <li>
                    Growthsuite puede terminar el servicio por incumplimiento de
                    estos Términos o falta de pago, avisando por escrito.
                  </li>
                  <li>
                    Al terminar, el Restaurante puede pedir una exportación de su
                    información dentro de los 30 días siguientes. Después de ese
                    plazo, Growthsuite puede eliminarla, salvo lo que deba
                    conservar por ley.
                  </li>
                </ul>
              </Article>

              <Article id="cambios" num="15" title="Cambios a los términos">
                <p>
                  Growthsuite puede actualizar estos Términos. La versión vigente
                  se publica en esta página con su fecha. Los cambios importantes
                  se avisan al Restaurante con al menos 15 días de anticipación;
                  seguir usando los Servicios después de esa fecha implica
                  aceptarlos.
                </p>
              </Article>

              <Article id="ley" num="16" title="Ley aplicable">
                <p>
                  Estos Términos se rigen por las leyes de los Estados Unidos
                  Mexicanos. Para cualquier controversia, las partes se someten a
                  los tribunales de la Ciudad de México, renunciando a cualquier
                  otro fuero que pudiera corresponderles.
                </p>
              </Article>

              <Article id="contacto" num="17" title="Contacto">
                <p>
                  Para dudas sobre estos Términos, cancelaciones o para retirar
                  una autorización:
                </p>
                <div className="pp-contact-card">
                  <div className="pp-contact-row">
                    <a
                      href="mailto:clientes@growthsuite.com.mx"
                      className="pp-link"
                    >
                      clientes@growthsuite.com.mx
                    </a>
                  </div>
                  <div className="pp-contact-row">
                    <span>
                      Av. Baja California 275, piso 5, Hipódromo, Cuauhtémoc,
                      06100 CDMX
                    </span>
                  </div>
                </div>
              </Article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
