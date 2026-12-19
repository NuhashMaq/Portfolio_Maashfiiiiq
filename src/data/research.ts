export const conference =
  '8th International Conference on Advances in Civil Engineering (ICACE 2026)';
export const research = [
  {
    area: 'Air quality',
    title:
      'Air Quality Forecasting in the Dhaka–Chattogram Industrial Corridor Using Transformer-Based Sequence Models',
    method:
      'I tested a PyTorch Temporal Fusion Transformer on modeled PM₂.₅ and NO₂ data at 24, 48 and 72 hours.',
    result:
      'At 72 hours, PM₂.₅ mean absolute error fell from 12.56 to 11.63 µg/m³ against a persistence baseline. Persistence performed better at 24 hours.',
  },
  {
    area: 'Traffic speed',
    title:
      'Urban Traffic Speed Forecasting for Dhaka via DCRNN with Cross-Domain Transfer Learning',
    method:
      'I compared a diffusion convolutional recurrent neural network with four baselines on eight METR-LA sensors. I also built a 256-node road graph from OpenStreetMap for transfer to Dhaka.',
    result:
      'On METR-LA, 15-minute mean absolute error fell from 7.62 with GRU to 5.39 with DCRNN. The Dhaka graph was a separate transfer experiment.',
  },
];
