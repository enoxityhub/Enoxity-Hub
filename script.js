const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
}));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const roles = {
  aggressive: {
    index: '01', kicker: 'FAST ENTRY / CLOSE QUARTERS', title: 'OWN THE<br><span>PACE.</span>',
    description: 'Prioritise mobility and aim-down-sight speed. Take fights on your terms, keep moving between cover and avoid crossing open lanes without a plan.',
    points: ['Choose mobility-friendly attachments.', 'Keep sprint-to-fire and ADS feel comfortable.', 'Use cover to close distance safely.', 'Practise centring before you challenge.']
  },
  balanced: {
    index: '02', kicker: 'FLEXIBLE PLAY / ALL-ROUND', title: 'STAY<br><span>ADAPTABLE.</span>',
    description: 'Build for a mix of movement, control and range. A balanced setup gives you room to respond to different situations without specialising too heavily in one area.',
    points: ['Balance recoil control with handling.', 'Choose an optic only if it genuinely helps.', 'Keep enough mobility for repositioning.', 'Test the build at several engagement distances.']
  },
  range: {
    index: '03', kicker: 'LANE CONTROL / DISTANCE', title: 'OWN THE<br><span>ANGLE.</span>',
    description: 'Prioritise accuracy and recoil consistency for longer sightlines. Positioning and patience matter: avoid staying exposed after giving away your location.',
    points: ['Prioritise recoil and accuracy where needed.', 'Use cover and strong positions.', 'Avoid attachments that make handling unusable.', 'Reposition after opponents identify your lane.']
  }
};
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => {
    item.classList.remove('active');
    item.setAttribute('aria-selected', 'false');
  });
  tab.classList.add('active');
  tab.setAttribute('aria-selected', 'true');
  const role = roles[tab.dataset.role];
  if (!role) return;
  document.getElementById('role-index').textContent = role.index;
  document.getElementById('role-kicker').textContent = role.kicker;
  document.getElementById('role-title').innerHTML = role.title;
  document.getElementById('role-description').textContent = role.description;
  const list = document.getElementById('role-points');
  list.replaceChildren(...role.points.map(point => {
    const li = document.createElement('li');
    li.textContent = point;
    return li;
  }));
}));
