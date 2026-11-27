const entries = [...document.querySelectorAll('.traveler')];
const nameField = document.querySelector('#query');
const region = document.querySelector('#region');
const element = document.querySelector('#element');
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
function filterTravelers() {
  let visible = 0;
  for (const card of entries) {
    const matches = normalize(card.dataset.name).includes(normalize(nameField.value)) &&
      (!region.value || card.dataset.region.split('|').includes(region.value)) &&
      (!element.value || card.dataset.element.split('|').includes(element.value));
    card.hidden = !matches;
    if (matches) visible++;
  }
  document.querySelector('#count').textContent = visible ? visible + (visible === 1 ? ' viajero' : ' viajeros') : 'Sin coincidencias. Probá con otro nombre o filtro.';
}
region.value = new URLSearchParams(location.search).get('region') || '';
for (const field of [nameField,region,element]) field.addEventListener('input',filterTravelers);
filterTravelers();
function openLinkedTraveler() {
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.matches('.traveler')) { target.open = true; target.scrollIntoView(); }
}
openLinkedTraveler();
window.addEventListener('hashchange',openLinkedTraveler);
