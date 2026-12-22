export const restaurant = {
  name: 'Aubada',
  tagline: 'Cocina honesta. Fuego lento. Buen producto.',
  address: 'Barcelona · Dirección pendiente',
  phone: '93 555 01 28',
  hours: 'Mar–Dom · 13:00–16:00 y 20:00–23:00',
}

export const dishes = [
  { category: 'Para empezar', name: 'Pan de masa madre y tomate', description: 'Aceite de oliva virgen extra, sal de escamas', price: '6 €' },
  { category: 'Para empezar', name: 'Croquetas de temporada', description: 'Cremosas por dentro, crujientes por fuera · 4 uds.', price: '9 €' },
  { category: 'Para empezar', name: 'Burrata y tomate de huerta', description: 'Albahaca fresca y vinagreta suave', price: '13 €' },
  { category: 'De la brasa', name: 'Pollo de corral', description: 'Marinado de hierbas, patatas al romero', price: '18 €' },
  { category: 'De la brasa', name: 'Entrecot de vaca madurada', description: '250 g, verduras asadas y salsa de pimienta', price: '27 €' },
  { category: 'De la brasa', name: 'Verduras de temporada', description: 'A la brasa, romesco casero y frutos secos', price: '16 €' },
  { category: 'Para terminar', name: 'Tarta de queso al horno', description: 'Con frutos rojos', price: '7 €' },
  { category: 'Para terminar', name: 'Crema catalana', description: 'Clásica, con azúcar caramelizado al momento', price: '6 €' },
]

export const bookingConfig = {
  openingDays: [2, 3, 4, 5, 6, 0], // martes a domingo; lunes cerrado
  times: ['13:00', '13:30', '14:00', '14:30', '20:00', '20:30', '21:00', '21:30'],
  maxPeoplePerSlot: 24,
}
