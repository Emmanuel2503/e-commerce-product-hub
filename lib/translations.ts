import type { Product } from "./types";

export const categoryLabels: Record<string, string> = {
  "men's clothing": "Ropa de Hombre",
  "women's clothing": "Ropa de Mujer",
  jewelery: "Joyería",
  electronics: "Electrónica",
};

export function translateCategory(category: string): string {
  return categoryLabels[category] ?? category;
}

const productTranslations: Record<number, { title: string; description: string }> = {
  1: {
    title: "Fjallraven - Mochila Foldsack No. 1, para Laptops de hasta 15\"",
    description:
      "Tu mochila perfecta para el uso diario y paseos por el bosque. Guarda tu laptop (de hasta 15 pulgadas) en el compartimento acolchado, ideal para el día a día.",
  },
  2: {
    title: "Camiseta Casual Premium de Corte Slim para Hombre",
    description:
      "El diseño clásico ajustado que combina con todo. Confeccionada en un algodón de calidad, cómoda y transpirable para el uso diario.",
  },
  3: {
    title: "Chaqueta de Algodón para Hombre",
    description:
      "Chaqueta entretiempo de manga larga con cierre de botones y bolsillos frontales, perfecta para primavera y otoño.",
  },
  4: {
    title: "Camiseta Casual de Corte Slim para Hombre",
    description:
      "Camiseta de manga larga con corte ajustado, tejido suave y elástico que se adapta al cuerpo sin perder comodidad.",
  },
  5: {
    title: "Pulsera John Hardy Legends Naga en Oro y Plata",
    description:
      "De la colección Legends Naga, inspirada en el dragón de agua legendario que fusiona la fuerza de la tierra con la sabiduría del mar.",
  },
  6: {
    title: "Anillo Solid Gold Petite Micropave",
    description:
      "Anillo satinado de 18 quilates chapado en oro, apto para uso diario en cualquier ocasión. Combina brillo discreto con elegancia atemporal.",
  },
  7: {
    title: "Anillo Princess Chapado en Oro Blanco",
    description:
      "Anillo clásico chapado en oro blanco de 4 quilates con corte princesa, ideal para compromiso o como regalo especial.",
  },
  8: {
    title: "Aros Dobles Pierced Owl Chapados en Oro Rosa",
    description:
      "Aros de acero inoxidable chapados en oro rosa con diseño de doble aro, resistentes y aptos para uso diario.",
  },
  9: {
    title: "Disco Duro Externo Portátil WD 2TB Elements - USB 3.0",
    description:
      "Almacenamiento portátil de alta capacidad y transferencia USB 3.0, compatible con USB 2.0. Formateado en NTFS para Windows.",
  },
  10: {
    title: "SSD Interno SanDisk SSD PLUS 1TB - SATA III 6 Gb/s",
    description:
      "Sencilla actualización para acelerar el rendimiento de tu equipo, con lectura secuencial de hasta 535 MB/s y mayor durabilidad que un disco duro tradicional.",
  },
  11: {
    title: 'SSD Interno Silicon Power 256GB 3D NAND A55, SATA III 2.5" 7mm',
    description:
      "Unidad de estado sólido con caché SLC de alto rendimiento para lectura y escritura, mayor eficiencia energética y resistencia a golpes que un disco mecánico.",
  },
  12: {
    title: "Disco Duro Externo WD 4TB Gaming Drive, Compatible con PlayStation 4",
    description:
      "Diseñado para consola, expande el almacenamiento de tu PS4 de forma sencilla conectándolo por USB 3.0. Certificado oficialmente por PlayStation.",
  },
  13: {
    title: 'Monitor Acer SB220Q bi 21.5" Full HD (1920x1080) IPS Ultra Delgado',
    description:
      "Monitor IPS con bordes ultra delgados sin marco, tecnología de baja emisión de luz azul y libre de parpadeo para mayor comodidad visual.",
  },
  14: {
    title: 'Monitor Curvo Samsung 49" CHG90 144Hz para Gaming',
    description:
      "Monitor curvo de doble pantalla completa con resolución QHD, 144Hz de tasa de refresco y tecnología HDR para una experiencia envolvente.",
  },
  15: {
    title: "Chaqueta 3 en 1 para Snowboard BIYLACLESEN para Mujer",
    description:
      "Abrigo impermeable y transpirable con capa interior desmontable, ideal para nieve y bajas temperaturas.",
  },
  16: {
    title: "Chaqueta Biker de Cuero Sintético con Capucha Desmontable para Mujer",
    description:
      "Chaqueta estilo motociclista con capucha extraíble, cierres de cremallera y forro cálido para un look urbano y funcional.",
  },
  17: {
    title: "Chaqueta Cortavientos Impermeable para Mujer, Ideal para Senderismo",
    description:
      "Chaqueta ligera con capucha, resistente al agua y al viento, perfecta para actividades al aire libre y escalada.",
  },
  18: {
    title: "Blusa de Manga Corta con Cuello Barco MBJ para Mujer",
    description:
      "Blusa 95% rayón y 5% spandex, ligera y con caída suelta, cómoda para el uso diario en cualquier temporada.",
  },
  19: {
    title: "Camiseta de Manga Corta Opna para Mujer",
    description:
      "Tela transpirable que absorbe la humedad, corte cómodo y versátil, ideal para entrenar o para el uso casual diario.",
  },
  20: {
    title: "Camiseta Casual de Algodón DANVOUY para Mujer",
    description:
      "Camiseta 95% algodón y 5% spandex, suave, elástica y de secado rápido, perfecta para combinar en cualquier look casual.",
  },
};

export function localizeProduct(product: Product): Product {
  const translation = productTranslations[product.id];
  if (!translation) return product;
  return { ...product, title: translation.title, description: translation.description };
}
