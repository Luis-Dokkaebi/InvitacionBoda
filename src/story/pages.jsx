import { useId, useState } from 'react';
import { STORY } from './content.js';
import { mapLinks } from '../maps.js';
import { gsap, drawSvg, handwrite, textIn, typewrite } from './anim.js';
import {
  CanPhones,
  CoffeeScene,
  CoverCouple,
  DogScene,
  Envelope,
  HeartDivider,
  KidsScene,
  LiftCouple,
  RunningCouple,
  SelfieScene,
  StairsCouple,
  SwingsCouple,
  ToastCouple,
  WeddingDance,
} from './illustrations.jsx';

/* La "A" mayúscula de Great Vibes parece minúscula: se dibuja con Alex Brush. */
function CoupleName() {
  const [first, ...rest] = STORY.couple;
  return (
    <>
      <span className="script-cap">{first}</span>
      {rest.join('')}
    </>
  );
}

/**
 * Texto que se escribe letra por letra sin mover el layout (el "fantasma" reserva el espacio).
 * Cada "\n" del texto es una línea que se escribe después de la anterior.
 */
function Typed({ text }) {
  return (
    <span className="tw">
      {text.split('\n').map((line, index) => (
        <span key={index} className="tw-line">
          <span className="tw-ghost" aria-hidden="true">
            {line}
          </span>
          <span className="tw-live" data-text={line} aria-hidden="true">
            {line}
          </span>
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </span>
  );
}

/* ---------- Página 1: La Portada ---------- */

function Cover() {
  return (
    <div className="pg pg-cover">
      <p className="cover-kicker">{STORY.cover.kicker}</p>
      <h1 className="cover-title">{STORY.cover.title}</h1>
      <CoverCouple className="cover-art" />
      <p className="cover-byline">
        {STORY.cover.byline} <span className="script red">
          <CoupleName />
        </span>
      </p>
    </div>
  );
}

function buildCover(tl, root, api) {
  const q = gsap.utils.selector(root);
  textIn(tl, q('.cover-kicker'), 0.3, { duration: 0.8 });
  tl.fromTo(
    q('.cover-title'),
    { autoAlpha: 0, scale: 1.2 },
    { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'back.out(2)' },
    1.1
  );
  drawSvg(tl, root.querySelector('.cover-art'), '>');
  tl.call(api.startHearts);
  textIn(tl, q('.cover-byline'), '+=0.2', { duration: 0.9 });
}

/* ---------- Página 2: El Inicio ---------- */

const PANEL_ART = { cafe: CoffeeScene, selfie: SelfieScene, perro: DogScene, ninos: KidsScene };

function Beginning() {
  return (
    <div className="pg pg-begin">
      <header className="begin-head">
        <p className="begin-intro">
          <Typed text={STORY.beginning.intro} />
        </p>
        <h2 className="script red begin-names">
          <CoupleName />
        </h2>
      </header>
      <div className="panels">
        {STORY.beginning.panels.map((panel, index) => {
          const Art = PANEL_ART[panel.id];
          return (
            <figure key={panel.id} className={`panel panel-${index}`}>
              <Art />
              <figcaption>{panel.text}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function buildBeginning(tl, root) {
  const q = gsap.utils.selector(root);
  typewrite(tl, root.querySelector('.begin-intro'), 0.3, { speed: 0.08 });
  handwrite(tl, root.querySelector('.begin-names'), '>');
  q('.panel').forEach((panel) => {
    tl.fromTo(
      panel,
      { autoAlpha: 0, scale: 0.94 },
      { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' },
      '+=0.15'
    );
    drawSvg(tl, panel.querySelector('.draw-svg'), '<0.1', { duration: 1.3 });
    textIn(tl, panel.querySelector('figcaption'), '>-0.25', { duration: 0.5 });
  });
}

/* ---------- Página 3: La Decisión ---------- */

function Decision() {
  const { lines } = STORY.decision;
  return (
    <div className="pg pg-decision">
      <p className="decision-top">{STORY.decision.top}</p>
      <div className="decision-art decision-run">
        <RunningCouple />
      </div>
      <div className="decision-lines">
        {lines.map((line, index) => (
          <p key={line} className={index === lines.length - 1 ? 'decision-final red' : undefined}>
            {line}
          </p>
        ))}
      </div>
      <div className="decision-art decision-lift">
        <LiftCouple />
      </div>
    </div>
  );
}

function buildDecision(tl, root, api) {
  const q = gsap.utils.selector(root);
  textIn(tl, q('.decision-top'), 0.3, { duration: 0.8 });
  drawSvg(tl, root.querySelector('.decision-run .draw-svg'), '>-0.1', { duration: 1.4 });
  // Movimiento sutil de la pareja hacia el centro mientras se dibuja.
  tl.fromTo(q('.runners'), { x: -34 }, { x: 0, duration: 2.4, ease: 'power1.out' }, '<');
  textIn(tl, q('.decision-lines p'), '>-0.6', { stagger: 0.5 });
  const lift = root.querySelector('.decision-lift');
  drawSvg(tl, lift.querySelector('.draw-svg'), '>-0.1', { duration: 1.3 });
  // Lluvia de corazones rojos desde la ilustración del abrazo.
  tl.call(() => api.burst(lift), [], '>-0.3');
  tl.call(() => api.burst(lift, 14), [], '+=0.9');
}

/* ---------- Página 4: La Fecha ---------- */

function DatePage() {
  const arcId = useId();
  return (
    <div className="pg pg-date">
      <svg className="curved-title" viewBox="0 0 300 96" role="img" aria-label={STORY.date.title}>
        <path id={arcId} d="M18 88 Q150 -4 282 88" fill="none" />
        <text>
          <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
            {STORY.date.title}
          </textPath>
        </text>
      </svg>
      <div className="date-art">
        <WeddingDance />
      </div>
      <p className="date-text">{STORY.date.date}</p>
      <HeartDivider />
    </div>
  );
}

function buildDate(tl, root) {
  const q = gsap.utils.selector(root);
  tl.fromTo(
    q('.curved-title'),
    { autoAlpha: 0, y: -90 },
    { autoAlpha: 1, y: 0, duration: 1.1, ease: 'bounce.out' },
    0.3
  );
  drawSvg(tl, root.querySelector('.date-art .draw-svg'), '>-0.2');
  tl.fromTo(
    q('.date-text'),
    { autoAlpha: 0, scale: 0.6 },
    { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'back.out(1.6)' },
    '>'
  );
  drawSvg(tl, root.querySelector('.heart-divider'), '<0.3', { duration: 0.9 });
}

/* ---------- Página 5: El Escenario ---------- */

function Venue() {
  const { venue } = STORY;
  return (
    <div className="pg pg-venue">
      <header className="venue-head">
        <h2 className="venue-name">{venue.name}</h2>
        <p className="script red venue-city">{venue.city}</p>
      </header>
      <p className="venue-paragraph">{venue.paragraph}</p>
      <div className="venue-row">
        <div className="venue-stairs">
          <StairsCouple />
        </div>
        <p className="venue-dress red">
          <Typed text={venue.dressCode} />
        </p>
      </div>
      <p className="venue-time">
        <span className="venue-time-label">a las</span> {venue.time}
      </p>
      <VenueMap />
      <div className="venue-toast">
        <ToastCouple />
      </div>
    </div>
  );
}

// Botón para abrir la ubicación en la app de mapas (y links a otras apps si hay coordenadas).
function VenueMap() {
  const [main, ...others] = mapLinks();
  return (
    <div className="venue-map">
      <a className="venue-map-cta" href={main.href} target="_blank" rel="noopener noreferrer">
        <span aria-hidden="true">📍</span> {STORY.venue.map.cta}
      </a>
      {others.length > 0 && (
        <p className="venue-map-others">
          o ábrelo en{' '}
          {others.map((link, i) => (
            <span key={link.id}>
              {i > 0 && ' · '}
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

function buildVenue(tl, root) {
  const q = gsap.utils.selector(root);
  textIn(tl, [...q('.venue-name'), ...q('.venue-city')], 0.3, { stagger: 0.4 });
  textIn(tl, q('.venue-paragraph'), '>', { duration: 0.9 });
  drawSvg(tl, root.querySelector('.venue-stairs .draw-svg'), '>', { duration: 1.3 });
  typewrite(tl, root.querySelector('.venue-dress'), '>-0.1');
  textIn(tl, q('.venue-time'), '>', { duration: 0.6 });
  textIn(tl, q('.venue-map'), '>-0.2', { duration: 0.6 });
  drawSvg(tl, root.querySelector('.venue-toast .draw-svg'), '>-0.1', { duration: 1.3 });
}

/* ---------- Página 6: Los Obsequios ---------- */

// Corazón de 7×6: cada "x" es un sobre. La lluvia de sobres termina formando esta figura.
const HEART_GRID = ['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'];
const HEART_CELLS = HEART_GRID.flatMap((row, r) =>
  [...row].flatMap((cell, c) =>
    cell === 'x' ? [{ r, c, tilt: (((r * 7 + c * 13) % 9) - 4) * 2.5 }] : []
  )
);

function Gifts() {
  return (
    <div className="pg pg-gifts">
      <div className="gifts-art">
        <SwingsCouple />
      </div>
      <h2 className="script red gifts-title">{STORY.gifts.title}</h2>
      <p className="gifts-text">{STORY.gifts.paragraph}</p>
      <div className="gifts-heart" aria-hidden="true">
        {HEART_CELLS.map(({ r, c, tilt }) => (
          <span
            key={`${r}-${c}`}
            className="envelope"
            data-tilt={tilt}
            style={{ '--r': r, '--c': c }}
          >
            <Envelope variant={r + c} />
          </span>
        ))}
      </div>
    </div>
  );
}

function buildGifts(tl, root, api) {
  const q = gsap.utils.selector(root);
  drawSvg(tl, root.querySelector('.gifts-art .draw-svg'), 0.3);
  textIn(tl, q('.gifts-title'), '>-0.2', { duration: 0.8 });
  textIn(tl, q('.gifts-text'), '>-0.2', { duration: 0.9 });
  // Lluvia de sobres: caen desde arriba de la página, girando, y aterrizan en su lugar del corazón.
  tl.fromTo(
    q('.envelope'),
    {
      autoAlpha: 1,
      yPercent: (i) => -3000 - (i % 5) * 180,
      xPercent: () => gsap.utils.random(-250, 250),
      rotation: () => gsap.utils.random(-60, 60),
    },
    {
      yPercent: 0,
      xPercent: 0,
      rotation: (i, element) => Number(element.dataset.tilt),
      duration: 1.4,
      ease: 'bounce.out',
      stagger: { each: 0.09, from: 'random' },
    },
    '>-0.4'
  );
  // El corazón late y suelta corazones.
  tl.to(q('.gifts-heart'), { scale: 1.06, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 3 }, '>');
  tl.call(() => api.burst(root.querySelector('.gifts-heart'), 16), [], '<');
}

/* ---------- Página 7: Toma Nota ---------- */

function Note() {
  return (
    <div className="pg pg-note">
      <div className="note-card">
        <h2 className="note-title">{STORY.note.title}</h2>
        <HeartDivider />
        <p className="note-text">{STORY.note.paragraph}</p>
      </div>
    </div>
  );
}

function buildNote(tl, root) {
  const q = gsap.utils.selector(root);
  tl.fromTo(
    q('.note-card'),
    { autoAlpha: 0, y: 40, rotation: -3 },
    { autoAlpha: 1, y: 0, rotation: -1, duration: 0.9, ease: 'back.out(1.4)' },
    0.3
  );
  textIn(tl, q('.note-title'), '>-0.2', { duration: 0.8 });
  drawSvg(tl, root.querySelector('.heart-divider'), '>-0.2', { duration: 0.9 });
  textIn(tl, q('.note-text'), '>-0.3', { duration: 0.9 });
}

/* ---------- Página 8: La Confirmación ---------- */

function Confirm({ onConfirm }) {
  return (
    // Toda la página es el CTA: al tocarla se abre el formulario de confirmación.
    <button type="button" className="pg pg-confirm" onClick={onConfirm}>
      <span className="confirm-title">{STORY.confirm.title}</span>
      <span className="confirm-art">
        <CanPhones />
      </span>
      <span className="confirm-cta">
        <span className="confirm-cta-inner">{STORY.confirm.cta}</span>
      </span>
    </button>
  );
}

function buildConfirm(tl, root) {
  const q = gsap.utils.selector(root);
  textIn(tl, q('.confirm-title'), 0.3, { duration: 0.8 });
  drawSvg(tl, root.querySelector('.confirm-art .draw-svg'), '>-0.1', { duration: 1.3 });
  textIn(tl, q('.confirm-cta'), '>', { duration: 0.6 });
}

/* ---------- Página 9: El Cierre ---------- */

function Closing() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const { closing } = STORY;
  return (
    <div className="pg pg-closing">
      <h2 className="script red closing-title">
        <CoupleName />
      </h2>
      <figure className="polaroid">
        <div className="polaroid-photo">
          {photoFailed ? (
            <CoverCouple className="polaroid-fallback" />
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}${closing.photo}`}
              alt={closing.photoAlt}
              onError={() => setPhotoFailed(true)}
            />
          )}
        </div>
        <figcaption className="polaroid-caption">{STORY.date.date}</figcaption>
      </figure>
      <p className="closing-end">{closing.ending}</p>
    </div>
  );
}

function buildClosing(tl, root, api) {
  const q = gsap.utils.selector(root);
  textIn(tl, q('.closing-title'), 0.3, { duration: 0.8 });
  tl.fromTo(
    q('.polaroid'),
    { autoAlpha: 0, scale: 0.8, rotation: -2 },
    { autoAlpha: 1, scale: 1, rotation: -2, duration: 1.1, ease: 'power3.out' },
    '>-0.1'
  );
  tl.call(api.startHearts);
  textIn(tl, q('.closing-end'), '>+0.2', { duration: 1 });
}

/** Las 9 páginas del libro, en orden. `hearts` = corazones flotando en bucle en esa página. */
export const PAGES = [
  { id: 'portada', label: 'La portada', Component: Cover, build: buildCover, hearts: true },
  { id: 'inicio', label: 'El inicio', Component: Beginning, build: buildBeginning },
  { id: 'decision', label: 'La decisión', Component: Decision, build: buildDecision },
  { id: 'fecha', label: 'La fecha', Component: DatePage, build: buildDate },
  { id: 'escenario', label: 'El escenario', Component: Venue, build: buildVenue },
  { id: 'obsequios', label: 'Los obsequios', Component: Gifts, build: buildGifts },
  { id: 'nota', label: 'Toma nota', Component: Note, build: buildNote },
  { id: 'confirmacion', label: 'La confirmación', Component: Confirm, build: buildConfirm },
  { id: 'cierre', label: 'El cierre', Component: Closing, build: buildClosing, hearts: true },
];
