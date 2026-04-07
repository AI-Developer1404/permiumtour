export interface TourData {
  id: string;
  gallery: string[];
  priceBase: number;
  childPriceBase: number;
  mapOrigin: string;
  mapDestination: string;
}

export const TOURS: TourData[] = [
  {
    id: 'dutch-classics',
    gallery: [
      "https://images.unsplash.com/photo-1549082984-1323b94df9a6?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1610486001229-2ec8bb3dfffe?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=1200"
    ],
    priceBase: 49.50,
    childPriceBase: 39.50,
    mapOrigin: 'Amsterdam+Centraal',
    mapDestination: 'Zaanse+Schans'
  },
  {
    id: 'castles-history',
    gallery: [
      "https://images.unsplash.com/photo-1590059393144-884639735d4d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1628155930542-3c7a64e2c848?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1616422285150-16d1ba1f22e8?auto=format&fit=crop&q=80&w=1200"
    ],
    priceBase: 99.50,
    childPriceBase: 79.50,
    mapOrigin: 'Amsterdam+Centraal',
    mapDestination: 'Kasteel+de+Haar'
  },
  {
    id: 'seasonal-specials',
    gallery: [
      "https://images.unsplash.com/photo-1526346698789-22fd84314424?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1584880556113-74b86d1a1b15?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1555562095-2fcb1b36966f?auto=format&fit=crop&q=80&w=1200"
    ],
    priceBase: 65.00,
    childPriceBase: 50.00,
    mapOrigin: 'Amsterdam+Centraal',
    mapDestination: 'Keukenhof'
  }
];

