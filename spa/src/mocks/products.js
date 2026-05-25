/**
 * Datos mock de productos para la vista Home.
 */

export const mockHomeProducts = [
  {
    id: 1,
    title: "Core i9-14900K",
    price: "589,00€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=i9-14900K",
    badge: "EN STOCK",
    category: "Procesadores",
    specs: [
      { label: "Núcleos", value: "24 Núcleos" },
      { label: "Frecuencia", value: "6.0 GHz Turbo" },
      { label: "TDP", value: "125W" },
    ],
  },
  {
    id: 2,
    title: "RTX 4080 Super",
    price: "1.049,00€",
    oldPrice: "1199€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=RTX+4080S",
    badge: "OFERTA",
    category: "Tarjetas Gráficas",
    specs: [
      { label: "Memoria", value: "16GB GDDR6X" },
      { label: "DLSS", value: "DLSS 3.5 Ready" },
      { label: "Puerto", value: "PCIe 4.0" },
    ],
  },
  {
    id: 3,
    title: "32GB DDR5 6400MHz",
    price: "145,00€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=DDR5+32GB",
    badge: null,
    category: "Memoria RAM",
    specs: [
      { label: "Kit", value: "2 x 16GB" },
      { label: "Latencia", value: "CL32" },
      { label: "Voltaje", value: "1.4V" },
    ],
  },
  {
    id: 4,
    title: "Z790 Master X",
    price: "620,00€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=Z790",
    badge: null,
    category: "Placas Base",
    specs: [
      { label: "Socket", value: "LGA 1700" },
      { label: "Factor", value: "E-ATX" },
      { label: "Red", value: "Wi-Fi 7 / 10GbE" },
    ],
  },
  {
    id: 5,
    title: "RTX 5090 Founders",
    price: "1.999,00€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=RTX+5090",
    badge: "EN STOCK",
    category: "Tarjetas Gráficas",
    specs: [
      { label: "Memoria", value: "24GB GDDR7" },
      { label: "Bus", value: "PCIe 5.0" },
      { label: "TDP", value: "450W" },
    ],
  },
  {
    id: 6,
    title: "Ryzen 9 9950X",
    price: "799,00€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=9950X",
    badge: null,
    category: "Procesadores",
    specs: [
      { label: "Núcleos", value: "16 Cores" },
      { label: "Frecuencia", value: "5.7 GHz" },
      { label: "TDP", value: "170W" },
    ],
  },
  {
    id: 7,
    title: "Samsung 990 PRO 4TB",
    price: "349,00€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=990+PRO",
    badge: null,
    category: "Placas Base",
    specs: [
      { label: "Interfaz", value: "NVMe Gen4" },
      { label: "Lectura", value: "7,450 MB/s" },
      { label: "Capacidad", value: "4TB" },
    ],
  },
  {
    id: 8,
    title: "64GB DDR5 5600MHz",
    price: "275,00€",
    image: "https://placehold.co/300x200/1a1a2e/e0e0e0?text=DDR5+64GB",
    badge: null,
    category: "Memoria RAM",
    specs: [
      { label: "Kit", value: "2 x 32GB" },
      { label: "Latencia", value: "CL36" },
      { label: "Voltaje", value: "1.35V" },
    ],
  },
];
