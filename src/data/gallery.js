const jpg = [13, 16];
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19];

export const photos = [
  ...numbers.map((n) => ({
    src: `/gallery/d${n}.${jpg.includes(n) ? "jpg" : "webp"}`,
    alt: `Dish photo ${n}`,
    type: "Food",
  })),
  { src: "/gallery/interior.webp", alt: "Dining area", type: "Interiors" },
  { src: "/gallery/int2.webp", alt: "Seating", type: "Interiors" },
  { src: "/gallery/hotel.webp", alt: "Restaurant entrance", type: "Entrance" },
];