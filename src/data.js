export const fallbackProfile = {
  name: 'Renato Cirino',
  eyebrow: 'Maratonista · Itapema / SC',
  headline: 'A história se constrói no caminho.',
  intro: 'Renato Ferreira Cirino é maratonista de Itapema, em Santa Catarina. Sua trajetória reúne resultados em corridas de rua e nos 42 quilômetros da Rio do Rastro Marathon.',
  instagram: 'https://www.instagram.com/atletarenatocirino/',
  hero_image: '/assets/images/renato-correndo-roda-gigante.jpg'
};

export const fallbackResults = [
  { id: '1', year: 2026, event: 'Rio do Rastro Marathon', distance: '42 km', time: '3h14min10s', position: '1º lugar' },
  { id: '2', year: 2026, event: 'Desafio Beto Carrero', distance: '10 km', time: '33min57s', position: '1º lugar' },
  { id: '3', year: 2026, event: 'Meia Maratona Internacional de Navegantes', distance: '21 km', time: '1h10min27s', position: '2º lugar' },
  { id: '4', year: 2025, event: 'Rio do Rastro Marathon', distance: '42 km', time: '3h13min52s', position: '1º lugar' },
  { id: '5', year: 2024, event: 'Meia Maratona de Pomerode', distance: '21 km', time: '1h09min28s', position: '4º lugar' },
  { id: '6', year: 2024, event: 'Maratona de Blumenau', distance: '42 km', time: '2h33min37s', position: '4º lugar' },
  { id: '7', year: 2023, event: 'SC21K', distance: '15 km', time: '51min13s', position: '2º lugar' }
];

export const highlights = {
  featured: {
    badge: '2×',
    subtitle: 'BICAMPEÃO · 42 KM',
    title: 'Rio do Rastro Marathon',
    times: [
      { year: 2025, time: '3h13min52s' },
      { year: 2026, time: '3h14min10s' }
    ]
  },
  cards: [
    { id: 'h-beto', position: '1º', event: 'Desafio Beto Carrero', meta: '10 KM · 2026', time: '33min57s' },
    { id: 'h-navegantes', position: '2º', event: 'Meia Maratona Internacional de Navegantes', meta: '21 KM · 2026', time: '1h10min27s' },
    { id: 'h-blumenau', position: '4º', event: 'Maratona de Blumenau', meta: '42 KM · 2024', time: '2h33min37s' },
    { id: 'h-pomerode', position: '4º', event: 'Meia Maratona de Pomerode', meta: '21 KM · 2024', time: '1h09min28s' }
  ]
};

export const fallbackGallery = [
  ['renato-correndo-uniforme-fibra.jpg', 'Em movimento'],
  ['renato-correndo-perfil.jpg', 'Foco no caminho'],
  ['renato-correndo-chuva.jpg', 'Na chuva'],
  ['renato-rio-do-rastro-campeao.jpg', 'Rio do Rastro Marathon'],
  ['renato-correndo-ezequiel-gimbal.jpg', 'Bastidores em movimento'],
  ['renato-bastidores-gravacao.jpg', 'Além da chegada']
].map(([file, caption], i) => ({
  id: String(i),
  image_url: '/assets/images/' + file,
  caption,
  sort_order: i
}));
