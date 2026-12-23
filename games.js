const games = [
  {
    id: 'forest-magic',
    image: 'assets/img/Icon_buble.png',
    imageType: 'icon',
    title: { ru: 'Лопай шарики: Магия леса', en: 'Bubble Shooter: Forest Magic' },
    description: {
      ru: 'Соединяйте по три шарика одного цвета. Используйте отскоки от стен, чтобы запустить цепную реакцию.',
      en: 'Match three bubbles of the same color. Bounce shots off walls to set off chain reactions.'
    },
    tags: ['Android', '6+'],
    stores: { ruStore: 'https://www.rustore.ru/catalog/app/com.avesstudio.forestmagic' }
  }
];

// Preview only. Store links lead to storefronts, not game listings.
if (new URLSearchParams(location.search).has('demo')) {
  games.push(
    {
      id: 'orbit', image: '', tags: ['Demo'],
      title: { ru: 'Орбита', en: 'Orbit' },
      description: { ru: 'Демо-карточка. Кнопки ведут на главные страницы магазинов.', en: 'Demo card. Links open store homepages.' },
      stores: { googlePlay: 'https://play.google.com/store/games', steam: 'https://store.steampowered.com/' }
    },
    {
      id: 'islands', image: '', tags: ['Demo'],
      title: { ru: 'Острова', en: 'Islands' },
      description: { ru: 'Пример карточки игры в разработке без ссылок на магазины.', en: 'Sample game in development without store links.' },
      stores: {}
    }
  );
}

function renderGames(lang) {
  const names = { googlePlay: 'Google Play', ruStore: 'RuStore', steam: 'Steam',
    yandexGames: lang === 'ru' ? 'Яндекс Игры' : 'Yandex Games' };
  const grid = document.querySelector('.grid');
  grid.replaceChildren();
  for (const game of games) {
    const card = document.querySelector('template').content.cloneNode(true);
    const find = selector => card.querySelector(selector);
    find('article').id = game.id;
    find('h3').textContent = game.title[lang];
    find('p').textContent = game.description[lang];
    find('.cover').textContent = game.title[lang];
    if (game.image) {
      const img = new Image();
      img.alt = '';
      img.onerror = () => img.remove();
      img.src = game.image;
      const cover = find('.cover');
      if (game.imageType === 'icon') {
        cover.classList.add('icon-cover');
        img.onload = () => {
          cover.style.backgroundImage = 'url("' + img.src + '")';
          cover.replaceChildren(img);
        };
      }
      cover.append(img);
    }
    for (const tag of game.tags) {
      const badge = document.createElement('span');
      badge.textContent = tag;
      find('.tags').append(badge);
    }
    const actions = find('.actions');
    for (const [store, url] of Object.entries(game.stores)) {
      if (!url?.trim()) continue;
      const link = document.createElement('a');
      link.href = url;
      link.textContent = names[store] || store;
      actions.append(link);
    }
    if (!actions.childElementCount) {
      const soon = document.createElement('span');
      soon.textContent = lang === 'ru' ? 'Скоро' : 'Coming soon';
      actions.append(soon);
    }
    grid.append(card);
  }
}
