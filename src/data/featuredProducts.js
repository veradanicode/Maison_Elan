import carmineGownImg from '../assets/products/carmine-draped-gown.avif';
import linenTunicIvoryImg from '../assets/products/linen-tunic-ivory.avif';
import linenTunicIndigoImg from '../assets/products/linen-tunic-indigo.avif';
import linenTunicSandImg from '../assets/products/linen-tunic-sand.avif';
import linenTunicGreyImg from '../assets/products/linen-tunic-grey.avif';
import chambrayShirtImg from '../assets/products/chambray-shirt-indigo.avif';
import crochetCardiganImg from '../assets/products/crochet-cardigan-ochre.avif';
import satinBomberImg from '../assets/products/satin-bomber-ochre.avif';
import knitPonchoImg from '../assets/products/knit-poncho-ivory.avif';
import denimJacketImg from '../assets/products/denim-jacket-ochre-collar.avif';
import camelWoolCoatImg from '../assets/products/camel-wool-coat-set.avif';
import noirGraphicTeeImg from '../assets/products/noir-graphic-tee.avif';
import heatherBlueTeeImg from '../assets/products/heather-blue-tee.avif';
import midnightBlazerImg from '../assets/products/midnight-oversized-blazer.avif';
import fuchsiaBlazerImg from '../assets/products/fuchsia-double-blazer.avif';
import whiteGraphicTeeImg from '../assets/products/white-graphic-tee.avif';
import amberHoodieSetImg from '../assets/products/amber-hoodie-jogger-set.avif';
import essentialTeeTrioImg from '../assets/products/essential-tee-trio.avif';
import leatherCorsetSetImg from '../assets/products/leather-corset-midi-set.avif';
import floralResortSetImg from '../assets/products/floral-embroidered-resort-set.avif';
import tweedBlazerSetImg from '../assets/products/tweed-skirt-blazer-set.avif';

export const FEATURED_PRODUCTS = [
  /* Row 1 (6 Cards) */
  {
    id: 'tunique-lin-atelier',
    collection: 'essentials',
    name: 'Tunique Lin Atelier',
    category: 'Ready-to-Wear',
    badge: 'New',
    price: 240,
    material: '100% French Flax Linen',
    description:
      'Relaxed band-collar tunic woven from breathable Normandy flax linen with effortless drape—available in four atelier tones.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Ivory White',
        hex: '#F3EFE6',
        image: linenTunicIvoryImg,
        objectPosition: '50% 44%',
      },
      {
        name: 'Indigo Slate',
        hex: '#2F4054',
        image: linenTunicIndigoImg,
        objectPosition: '50% 44%',
      },
      {
        name: 'Oatmeal Sand',
        hex: '#DDD5C7',
        image: linenTunicSandImg,
        objectPosition: '50% 44%',
      },
      {
        name: 'Heather Grey',
        hex: '#9EA3A8',
        image: linenTunicGreyImg,
        objectPosition: '50% 44%',
      },
    ],
  },
  {
    id: 'manteau-dune-camel',
    collection: 'tailored-edit',
    name: 'Manteau Tailleur Dune',
    category: 'Outerwear',
    badge: 'Bestseller',
    price: 680,
    material: 'Double-Faced Italian Wool',
    description:
      'Architectural camel-ochre wool overcoat tailored with sharp notch lapels and fluid shoulder lines for effortless layering.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Dune Camel',
        hex: '#B38252',
        image: camelWoolCoatImg,
        objectPosition: '50% 42%',
      },
    ],
  },
  {
    id: 'robe-drapee-carmine',
    collection: 'modern-silhouettes',
    name: 'Robe Drapée Carmine',
    category: 'Couture',
    badge: 'Atelier',
    price: 920,
    material: 'Silk-Blend Jersey & Drape',
    description:
      'Sculpted high-neck evening silhouette cascading into an asymmetrical floor-sweeping train—tailored in our Paris studio.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Carmine Red',
        hex: '#A8181D',
        image: carmineGownImg,
        objectPosition: '50% 28%',
      },
    ],
  },
  {
    id: 'blouson-dune-satin',
    collection: 'modern-silhouettes',
    name: 'Blouson Dune Satin',
    category: 'Outerwear',
    badge: 'Bestseller',
    price: 380,
    compareAtPrice: 440,
    material: 'Italian Matte Technical Satin',
    description:
      'Minimalist blouson cut in our signature warm Dune Ochre tone, finished with fine-ribbed trims and brushed hardware.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Dune Ochre',
        hex: '#AE6C37',
        image: satinBomberImg,
        objectPosition: '50% 56%',
      },
    ],
  },
  {
    id: 'blazer-tailleur-fuchsia',
    collection: 'tailored-edit',
    name: 'Blazer Croisé Magenta',
    category: 'Tailoring',
    badge: 'New',
    price: 540,
    material: 'Structured Virgin Wool Crepe',
    description:
      'Double-breasted sculpted blazer cinched cleanly at the waist with tonal buttons and peak Parisian lapels.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Magenta Rose',
        hex: '#C20E47',
        image: fuchsiaBlazerImg,
        objectPosition: '50% 48%',
      },
    ],
  },
  {
    id: 'cardigan-crochet-soleil',
    collection: 'finishing-touch',
    name: 'Cardigan Crochet Soleil',
    category: 'Knitwear',
    badge: 'Limited',
    price: 460,
    material: 'Hand-Crocheted Merino & Cotton',
    description:
      'Artisan open-front patchwork cardigan hand-crocheted in tonal Dune Ochre, Deep Umber, and warm Ivory medallions.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Ochre Umber',
        hex: '#AE6C37',
        image: crochetCardiganImg,
        objectPosition: '50% 44%',
      },
    ],
  },

  /* Row 2 (6 Cards) */
  {
    id: 'ensemble-tweed-noir',
    collection: 'tailored-edit',
    name: 'Ensemble Tweed Parisien',
    category: 'Tailoring',
    badge: 'Atelier',
    price: 620,
    material: 'Bouclé Tweed & Fine Wool',
    description:
      'Relaxed noir blazer paired with a textured monochrome bouclé mini skirt for sharp Parisian day-to-evening dressing.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Noir Tweed',
        hex: '#222124',
        image: tweedBlazerSetImg,
        objectPosition: '50% 24%',
      },
    ],
  },
  {
    id: 'corset-cuir-noir',
    collection: 'modern-silhouettes',
    name: 'Ensemble Corset Noir',
    category: 'Couture',
    badge: 'Limited',
    price: 760,
    material: 'Supple Lambskin & Crepe',
    description:
      'Off-shoulder sculpted leather bodice matched with a high-waist column skirt accented by gilded atelier buttons.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Onyx Noir',
        hex: '#181515',
        image: leatherCorsetSetImg,
        objectPosition: '50% 28%',
      },
    ],
  },
  {
    id: 'costume-oversize-minuit',
    collection: 'tailored-edit',
    name: 'Blazer Oversize Minuit',
    category: 'Tailoring',
    badge: 'New',
    price: 590,
    material: 'Super 120s Italian Wool',
    description:
      'Relaxed single-breasted midnight wool blazer with dropped shoulders and fluid tailored drape.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Midnight Noir',
        hex: '#16171C',
        image: midnightBlazerImg,
        objectPosition: '50% 26%',
      },
    ],
  },
  {
    id: 'veste-denim-col-ocre',
    collection: 'tailored-edit',
    name: 'Veste Denim Col Ocre',
    category: 'Outerwear',
    badge: 'Classic',
    price: 420,
    material: '13oz Raw Selvedge & Corduroy',
    description:
      'Structured indigo selvedge workwear jacket elevated with contrast topstitching and a Dune Ochre corduroy collar.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Selvedge Indigo',
        hex: '#263B59',
        image: denimJacketImg,
        objectPosition: '50% 42%',
      },
    ],
  },
  {
    id: 'poncho-maille-ivoire',
    collection: 'finishing-touch',
    name: 'Poncho Maille Ivoire',
    category: 'Knitwear',
    badge: 'Classic',
    price: 290,
    material: 'Organic Cotton-Linen Knit',
    description:
      'Airy V-neck draped cape knit in soft unbleached ivory yarn, framed with hand-twisted artisanal fringe.',
    sizes: ['One Size', 'S/M', 'M/L'],
    colors: [
      {
        name: 'Ivory Cream',
        hex: '#EDE4D3',
        image: knitPonchoImg,
        objectPosition: '50% 48%',
      },
    ],
  },
  {
    id: 'chemise-chambray-coeur',
    collection: 'essentials',
    name: 'Chemise Chambray Cœur',
    category: 'Ready-to-Wear',
    badge: 'Classic',
    price: 215,
    compareAtPrice: 255,
    material: 'Japanese Indigo Chambray',
    description:
      'Crisp tailored chambray button-down woven with delicate ivory micro-motifs and mother-of-pearl buttons.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Washed Indigo',
        hex: '#465F7C',
        image: chambrayShirtImg,
        objectPosition: '50% 48%',
      },
    ],
  },

  /* Row 3 (6 Cards) */
  {
    id: 'veste-broderie-riviera',
    collection: 'modern-silhouettes',
    name: 'Veste Broderie Riviera',
    category: 'Couture',
    badge: 'Limited',
    price: 640,
    material: 'Embroidered Cotton Twill',
    description:
      'Statement cropped floral-embroidered jacket styled with contrast ivory piping and sculptural waist tie.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Riviera Multi',
        hex: '#B8292F',
        image: floralResortSetImg,
        objectPosition: '50% 24%',
      },
    ],
  },
  {
    id: 'ensemble-molleton-soleil',
    collection: 'modern-silhouettes',
    name: 'Ensemble Molleton Soleil',
    category: 'Loungewear',
    badge: 'New',
    price: 310,
    material: 'Heavyweight Organic Fleece',
    description:
      'Relaxed cropped hoodie and tapered drawcord trouser crafted in brushed saffron-gold organic cotton fleece.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Saffron Gold',
        hex: '#E5A01D',
        image: amberHoodieSetImg,
        objectPosition: '50% 22%',
      },
    ],
  },
  {
    id: 'trio-tshirts-essentiels',
    collection: 'essentials',
    name: 'Trio T-Shirts Essentiels',
    category: 'Essentials',
    badge: 'Bestseller',
    price: 195,
    compareAtPrice: 230,
    material: 'Combed Supima Cotton Jersey',
    description:
      'Curated three-piece capsule of heavyweight crewneck tees in Charcoal, Chalk White, and Dove Grey.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Trio Neutrals',
        hex: '#5D5D60',
        image: essentialTeeTrioImg,
        objectPosition: '50% 50%',
      },
    ],
  },
  {
    id: 'tshirt-jersey-chine',
    collection: 'essentials',
    name: 'T-Shirt Jersey Chiné',
    category: 'Essentials',
    badge: 'Classic',
    price: 110,
    material: 'Slub Organic Cotton Jersey',
    description:
      'Featherweight sky-heather crewneck tee with gently rolled cuffs and an effortless lived-in drape.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Sky Heather',
        hex: '#9EB1C4',
        image: heatherBlueTeeImg,
        objectPosition: '46% 52%',
      },
    ],
  },
  {
    id: 'tshirt-graphique-noir',
    collection: 'essentials',
    name: 'T-Shirt Édition Noir',
    category: 'Essentials',
    badge: 'New',
    price: 125,
    material: '240gsm Heavy Cotton Jersey',
    description:
      'Structured jet-black heavyweight tee featuring minimalist contrast typography across the chest.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Jet Noir',
        hex: '#19191B',
        image: noirGraphicTeeImg,
        objectPosition: '50% 54%',
      },
    ],
  },
  {
    id: 'tshirt-atelier-blanc',
    collection: 'essentials',
    name: 'T-Shirt Édition Blanc',
    category: 'Essentials',
    badge: 'Limited',
    price: 125,
    material: '240gsm Heavy Cotton Jersey',
    description:
      'Relaxed chalk-white studio tee finished with an archival graphic emblem across the back.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      {
        name: 'Chalk White',
        hex: '#F1EFEA',
        image: whiteGraphicTeeImg,
        objectPosition: '50% 52%',
      },
    ],
  },
];
