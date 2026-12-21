'use strict';

const mast = document.querySelector('.mast');
const toggle = mast.querySelector('.nav-toggle');
const menu = mast.querySelector('nav');
mast.classList.add('nav-ready');

function showMenu(open) {
  mast.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}
toggle.addEventListener('click', () => showMenu(!mast.classList.contains('nav-open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && mast.classList.contains('nav-open')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mast.classList.contains('nav-open')) {
    showMenu(false);
    toggle.focus();
  }
});
mast.addEventListener('focusout', event => {
  if (event.relatedTarget && !mast.contains(event.relatedTarget)) showMenu(false);
});
matchMedia('(max-width: 700px)').addEventListener('change', () => showMenu(false));

// Scroll real links, so swiping, tabbing and the arrow controls share one position.
const track = document.querySelector('#projects');
const cards = [...track.querySelectorAll('.project')];
const controls = document.querySelector('.controls');
const previous = controls.querySelector('.prev');
const next = controls.querySelector('.next');
const counter = controls.querySelector('#current');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const step = () => cards[1].getBoundingClientRect().x - cards[0].getBoundingClientRect().x;
function updateControls() {
  const first = Math.round(track.scrollLeft / step());
  const visible = Math.round(track.clientWidth / step());
  previous.disabled = track.scrollLeft < 2;
  next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 2;
  const position = visible === 1 ? String(first + 1) : (first + 1) + ' to ' + Math.min(first + visible, cards.length);
  const message = 'Showing ' + position + ' of ' + cards.length + ' projects';
  if (counter.textContent !== message) counter.textContent = message;
}
function scrollCards(direction) {
  const width = step();
  const visible = Math.round(track.clientWidth / width);
  const target = Math.round(track.scrollLeft / width) + direction * visible;
  track.scrollTo({left: target * width, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
}
previous.addEventListener('click', () => scrollCards(-1));
next.addEventListener('click', () => scrollCards(1));
track.addEventListener('scroll', updateControls, {passive:true});
window.addEventListener('resize', updateControls);
track.classList.add('enhanced');
controls.hidden = false;
updateControls();

// Keep direct destinations for new tabs, downloads and older browsers.
const normalClick = event => event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
const story = document.querySelector('#case');
const reel = document.querySelector('#reel');
const video = reel.querySelector('video');
const watch = document.querySelector('#watch');
if (typeof story.showModal === 'function') {
  for (const card of cards) {
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', event => {
      if (!normalClick(event)) return;
      const template = document.getElementById('story-' + card.dataset.article);
      if (!template) return;
      event.preventDefault();
      story.querySelector('article').replaceChildren(template.content.cloneNode(true));
      story.showModal();
      story.scrollTop = 0;
    });
  }
  watch.setAttribute('aria-haspopup', 'dialog');
  watch.addEventListener('click', event => {
    if (!normalClick(event)) return;
    event.preventDefault();
    reel.showModal();
    if (!video.getAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => { /* The native controls remain available. */ });
  });
  reel.addEventListener('close', () => {
    video.pause();
    if (video.readyState) video.currentTime = 0;
  });
  for (const modal of [story, reel]) {
    modal.addEventListener('click', event => {
      if (event.target !== modal) return;
      const bounds = modal.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) modal.close();
    });
  }
}
