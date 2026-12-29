import fuchsiaBlazerImg from '../assets/products/fuchsia-double-blazer.avif';
import camelWoolCoatImg from '../assets/products/camel-wool-coat-set.avif';
import linenTunicIvoryImg from '../assets/products/linen-tunic-ivory.avif';
import linenTunicIndigoImg from '../assets/products/linen-tunic-indigo.avif';
import satinBomberImg from '../assets/products/satin-bomber-ochre.avif';
import leatherCorsetSetImg from '../assets/products/leather-corset-midi-set.avif';
import knitPonchoImg from '../assets/products/knit-poncho-ivory.avif';
import crochetCardiganImg from '../assets/products/crochet-cardigan-ochre.avif';

export const COLLECTIONS = [
  {
    id: 'tailored-edit',
    index: '01',
    tags: ['PARIS TAILORING', 'WOOL & SUITING'],
    name: 'The Tailored Edit',
    subtitle: 'Structured wool coats & sharp blazers.',
    image: fuchsiaBlazerImg,
    imagePosition: '50% 48%',
    hoverImage: camelWoolCoatImg,
    hoverPosition: '50% 34%',
  },
  {
    id: 'essentials',
    index: '02',
    tags: ['FRENCH FLAX', 'DAILY STAPLES'],
    name: 'The Essentials',
    subtitle: 'Breathable linen & crisp chambray.',
    image: linenTunicIvoryImg,
    imagePosition: '50% 44%',
    hoverImage: linenTunicIndigoImg,
    hoverPosition: '50% 42%',
  },
  {
    id: 'modern-silhouettes',
    index: '03',
    tags: ['SCULPTED DRAPE', 'EVENING & SATIN'],
    name: 'Modern Silhouettes',
    subtitle: 'Fluid outerwear & couture forms.',
    image: satinBomberImg,
    imagePosition: '50% 56%',
    hoverImage: leatherCorsetSetImg,
    hoverPosition: '50% 24%',
  },
  {
    id: 'finishing-touch',
    index: '04',
    tags: ['ARTISAN KNITS', 'HAND-FINISHED'],
    name: 'The Finishing Touch',
    subtitle: 'Crocheted layers & open-knit drapes.',
    image: knitPonchoImg,
    imagePosition: '50% 48%',
    hoverImage: crochetCardiganImg,
    hoverPosition: '50% 44%',
  },
];
