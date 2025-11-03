import styles from "./Accordion.module.css";
import { AccordionItem } from "./AccordionItem/AccordionItem";

export const Accordion = () => {
  return (
    <div className={styles.container}>
      <AccordionItem
        title="Tiempos de envío"
        content={
          <>
            <div className={styles.contentData}>
              <p className={styles.tittleText}>Zona 1: 1-3 días hábiles</p>
              <p className={styles.contentText}>
                Ciudad Autónoma de Buenos Aires y alrededores (AMBA)
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.tittleText}>Zona 2: 4-6 días hábiles</p>
              <p className={styles.contentText}>
                Provincias cercanas: Buenos Aires (interior), Córdoba, Santa Fe,
                Entre Ríos, Mendoza
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.tittleText}>Zona 3: 7-9 días hábiles</p>
              <p className={styles.contentText}>
                Otras provincias: Chaco, Tucumán, Salta, Jujuy, Santiago del
                Estero, La Rioja
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.tittleText}>Zona 4: 10-12 días hábiles</p>
              <p className={styles.contentText}>
                Regiones patagónicas: Neuquén, Río Negro, Chubut, Santa Cruz
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.tittleText}>Zona 5: A coordinar</p>
              <p className={styles.contentText}>
                Tierra del Fuego y zonas remotas
              </p>
            </div>

            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Los plazos indicados son estimativos. Nos comprometemos a
                despachar todos los pedidos dentro de las 24 horas hábiles
                posteriores a la compra. Luego, el tiempo de entrega depende del
                transporte seleccionado.
              </p>
            </div>
          </>
        }
      />

      <AccordionItem
        title="Formas de Pago"
        content={
          <>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Aceptamos todos los medios de pago disponibles en Mercado Pago:
                tarjetas de crédito, débito, y pagos en efectivo mediante
                Rapipago o Pago Fácil.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Las cuotas sin interés dependen del banco y pueden variar según
                la promoción vigente.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Cualquier descuento o promoción especial ofrecida por los bancos
                se gestiona directamente a través de Mercado Pago.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Nuestro objetivo es que tu pago sea seguro, rápido y sin
                complicaciones.
              </p>
            </div>
          </>
        }
      />

      <AccordionItem
        title="Descuentos y Promociones"
        content={
          <div className={styles.contentData}>
            <p className={styles.contentText}>
              Siempre buscamos premiar a nuestros clientes con ofertas
              especiales y promociones exclusivas. A veces ofrecemos descuentos
              en productos seleccionados o muestras gratuitas para que pruebes
              novedades. Además, durante fechas importantes como Black Friday y
              Cyber Monday, encontrarás descuentos muy atractivos para que
              ahorres en tus compras.
            </p>
          </div>
        }
      />

      <AccordionItem
        title="Transportes"
        content={
          <>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                1. Seleccionamos el transporte más adecuado según tu ubicación y
                el tiempo estimado de entrega.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                2. Registramos la orden de envío en nuestro sistema, incluyendo
                todos los datos necesarios: peso, destinatario y dirección de
                entrega.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                3. Generamos la etiqueta del paquete y lo entregamos al
                transporte seleccionado.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                4. Hacemos seguimiento del envío hasta que llega a su destino,
                asegurando que se entregue a tiempo y en perfectas condiciones.
              </p>
            </div>
          </>
        }
      />

      <AccordionItem
        title="¿Qué días se realizan las entregas?"
        content={
          <div className={styles.contentData}>
            <p className={styles.contentText}>
              Nuestras entregas se realizan de lunes a viernes, de 9:00 a 18:00
              horas. Durante estos horarios, nos aseguramos de que tu pedido
              llegue de manera rápida y segura.
            </p>
          </div>
        }
      />

      <AccordionItem
        title="¿Cuándo empiezan a correr los tiempos de envío?"
        content={
          <>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Los tiempos de entrega comienzan a contarse desde que tu pedido
                ha sido aceptado y procesado por nuestro sistema.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Nos comprometemos a despachar todos los pedidos dentro de las 24
                horas hábiles posteriores a la acreditación del pago. La mayoría
                de los envíos se realiza mucho antes de este plazo.
              </p>
            </div>
            <div className={styles.contentData}>
              <p className={styles.contentText}>
                Los envíos pueden realizarse por correo o transporte terrestre,
                dependiendo de tu ubicación. En caso de transporte terrestre, el
                despacho se realiza generalmente al día siguiente de acreditado
                el pago.
              </p>
            </div>
          </>
        }
      />

      <AccordionItem
        title="Garantía de Productos"
        content={
          <div className={styles.contentData}>
            <p className={styles.contentText}>
              Todos nuestros vinos cuentan con garantía de 6 meses por defectos
              de fabricación o problemas de envasado. La garantía no cubre daños
              causados por almacenamiento inadecuado, transporte externo o mal
              uso del producto.
            </p>
          </div>
        }
      />

      <AccordionItem
        title="Política de Devoluciones"
        content={
          <div className={styles.contentData}>
            <p className={styles.contentText}>
              Si no estás satisfecho con tu compra, puedes devolver el producto
              dentro de los 15 días posteriores a la entrega. Debe estar en
              perfecto estado y en su embalaje original.
            </p>
          </div>
        }
      />

      <AccordionItem
        title="Soporte y Atención al Cliente"
        content={
          <div className={styles.contentData}>
            <p className={styles.contentText}>
              Nuestro equipo de soporte está disponible de lunes a viernes de
              9:00 a 18:00 hs. para consultas sobre productos, pedidos o pagos.
              Puedes contactarnos por email o WhatsApp.
            </p>
          </div>
        }
      />
    </div>
  );
};
