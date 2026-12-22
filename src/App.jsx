import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { restaurant, bookingConfig } from './data'
import Menu from './menu'
import { LanguageProvider, useLanguage } from "./LanguageContext";

function Header() {
  const { language, setLanguage, t } = useLanguage();
  return <header className="header">
    <Link to="/" className="brand"><span className="brand-mark">☼</span> AUBADA</Link>
    <nav>
      <NavLink to="/sobre-nosotros">{t("story")}</NavLink>
      <NavLink to="/carta">{t("menu")}</NavLink>
      <NavLink to="/reservas">{t("booking")}</NavLink>
    </nav>
    <div className="language-selector">
      {["es", "ca", "en"].map((lang) => (
        <button
          key={lang}
          className={language === lang ? "language-active" : ""}
          onClick={() => setLanguage(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  </header>
}

function Home() {
  return <main>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">BARCELONA · COCINA MEDITERRÁNEA</p>
        <h1>El sabor de las cosas <em>hechas sin prisa.</em></h1>
        <p className="lead">Producto de temporada, fuego vivo y una mesa siempre lista para compartir.</p>
        <div className="actions"><Link className="button" to="/reservas">Reserva tu mesa</Link><Link className="text-link" to="/carta">Descubre la carta ↗</Link></div>
      </div>
      <div className="hero-image" role="img" aria-label="Mesa acogedora de restaurante con platos mediterráneos"><span>BUEN PRODUCTO<br/>Y MEJOR COMPAÑÍA</span></div>
    </section>
    <section className="intro">
      <p className="eyebrow">BIENVENIDOS A AUBADA</p>
      <h2>Una cocina con raíces<br/>y mirada curiosa.</h2>
      <p>Nos gusta cocinar con lo que da la estación, respetar el producto y disfrutar del ritual de sentarse alrededor de una mesa.</p>
      <Link className="text-link" to="/sobre-nosotros">Conócenos mejor ↗</Link>
    </section>
    <section className="feature-strip"><div><strong>De temporada</strong><span>Ingredientes frescos y cercanos</span></div><div><strong>Fuego y paciencia</strong><span>Sabores sencillos, bien trabajados</span></div><div><strong>Una mesa para todos</strong><span>Ven a celebrar lo cotidiano</span></div></section>
  </main>
}

function About() {
  return <main className="inner-page">
    <p className="eyebrow">QUIÉNES SOMOS</p><h1>La cocina empieza<br/><em>con buenas preguntas.</em></h1>
    <div className="about-layout"><div className="about-photo" role="img" aria-label="Interior cálido de restaurante"/><div>
      <h2>Un lugar para volver.</h2>
      <p>Aubada nació de una idea sencilla: cocinar rico, cuidar a quien se sienta a la mesa y no complicar lo que ya funciona.</p>
      <p>Trabajamos con pequeños productores, cambiamos la carta según la temporada y ponemos el fuego en el centro de nuestra cocina.</p>
      <p>Queremos que cada visita se sienta como una comida entre amigos: cercana, generosa y sin prisas.</p>
      <div className="note">Cocina mediterránea · Producto local · Hospitalidad</div>
    </div></div>
  </main>
}

function Reservations() {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [people, setPeople] = useState('2')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const day = date ? new Date(`${date}T12:00:00`).getDay() : null
  const isClosed = date && !bookingConfig.openingDays.includes(day)
  const isPast = date && date < new Date().toLocaleDateString('sv-SE')
  const slots = bookingConfig.times.map(t => {
    // Demo: algunos horarios aparecen completos para mostrar la validación.
    const full = date && (date.endsWith('-05') || date.endsWith('-12')) && ['14:00', '20:30'].includes(t)
    return { time: t, full }
  })

  function submit(e) {
    e.preventDefault()
    if (!date || !time || !name.trim()) return setMessage('Completa nombre, fecha y horario.')
    if (isPast) return setMessage('Elige una fecha futura.')
    if (isClosed) return setMessage('Ese día el restaurante está cerrado. Abrimos de martes a domingo.')
    if (slots.find(s => s.time === time)?.full) return setMessage('Ese horario está completo. Prueba con otro.')
    setMessage('')
    setConfirmed(true)
  }

  return <main className="inner-page booking-page">
    <p className="eyebrow">TE GUARDAMOS UN SITIO</p><h1>Reserva tu mesa</h1><p className="lead">Elige cuándo vienes y cuántos seréis.</p>
    {confirmed ? <div className="confirmation"><span className="check">✓</span><h2>¡Reserva de muestra confirmada!</h2><p>{name}, te esperamos el {date} a las {time} para {people} {people === '1' ? 'persona' : 'personas'}.</p><p className="small-print">Esta web es una demo: la reserva no se guarda ni se envía al restaurante.</p><button className="button" onClick={() => {setConfirmed(false);setDate('');setTime('');setName('')}}>Hacer otra reserva</button></div> :
    <form className="booking-form" onSubmit={submit}>
      <label>Tu nombre<input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre y apellido" required /></label>
      <div className="form-row"><label>Fecha<input type="date" value={date} min={new Date().toLocaleDateString('sv-SE')} onChange={e => {setDate(e.target.value);setTime('');setMessage('')}} required /></label>
      <label>Personas<select value={people} onChange={e => setPeople(e.target.value)}>{Array.from({length:8},(_,i)=><option key={i+1} value={i+1}>{i+1} {i===0?'persona':'personas'}</option>)}</select></label></div>
      {date && <div className="slot-area"><span className="field-title">Horario disponible</span>{isClosed ? <p className="alert">Cerrado los lunes. Selecciona otro día.</p> : isPast ? <p className="alert">La fecha ya ha pasado.</p> : <div className="slots">{slots.map(s => <button type="button" key={s.time} disabled={s.full} className={time===s.time?'slot selected':'slot'} onClick={()=>setTime(s.time)}>{s.time}{s.full?' · Completo':''}</button>)}</div>}</div>}
      {message && <p className="alert">{message}</p>}
      <button className="button submit-button" type="submit">Comprobar y reservar</button>
      <p className="small-print">Demo académica: disponibilidad ilustrativa, sin almacenamiento ni envío de datos.</p>
    </form>}
  </main>
}

function Footer() {
  return <footer><div><strong>AUBADA</strong><p>{restaurant.tagline}</p></div><div><p>{restaurant.address}</p><p>{restaurant.hours}</p><p>{restaurant.phone}</p></div><span className="copyright">© 2026 Aubada · Proyecto ficticio</span></footer>
}

function AppContent() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-nosotros" element={<About />} />
        <Route path="/carta" element={<Menu />} />
        <Route path="/reservas" element={<Reservations />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}