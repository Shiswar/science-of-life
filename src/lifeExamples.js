// "Life examples": real occurrences of each piece's pattern, keyed by piece id.
// Examples rated Genuine in the research doc, plus the Parthenon and Great Pyramid at Shae's
// request (captioned as disputed). Every image's licence was checked on Wikimedia Commons (4 Dec 2026). `file` is the Commons file name.

const BY_SA = (v) => ({ licence: `CC BY-SA ${v}`, licenceUrl: `https://creativecommons.org/licenses/by-sa/${v}/` })
const BY = (v) => ({ licence: `CC BY ${v}`, licenceUrl: `https://creativecommons.org/licenses/by/${v}/` })
const CC0 = { licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' }
const PD = { licence: 'Public domain', licenceUrl: 'https://creativecommons.org/publicdomain/mark/1.0/' }

export const LIFE_EXAMPLES = {
  'golden-spiral': [
    {
      file: 'Romanesco Brassica oleracea Richard Bartz.jpg',
      title: 'Romanesco broccoli',
      where: 'A vegetable bred in Italy since at least the 16th century. Its buds sit on spirals in Fibonacci counts, and each bud repeats the whole head.',
      alt: 'A head of lime-green Romanesco broccoli made of pointed spiralling buds',
      author: 'Richard Bartz',
      ...BY_SA('2.5'),
    },
    {
      file: 'De divina proportione - Illustration 11, crop.jpg',
      title: 'De divina proportione',
      where: "Luca Pacioli's book on the golden ratio, Venice, 1509. The solids were drawn by Leonardo da Vinci.",
      alt: 'A woodcut of a hollow geometric solid drawn as an open framework',
      author: 'Leonardo da Vinci',
      ...PD,
    },
    {
      file: 'Parthenon.jpg',
      title: 'Parthenon',
      where: 'Athens, Greece, 447–432 BC, by the architects Iktinos and Kallikrates. Golden-ratio claims are disputed: no ancient source mentions it, and the fit depends on where you measure.',
      alt: 'The marble columns and pediment of the Parthenon on the Acropolis',
      author: 'Tim Bekaert',
      ...PD,
    },
    {
      file: 'Great Pyramid of Giza - Pyramid of Khufu.jpg',
      title: 'Great Pyramid of Giza',
      where: 'Giza, Egypt, built for the pharaoh Khufu around 2560 BC. Its slope to half-base ratio is close to φ, but most scholars think that follows from Egyptian slope units, not design.',
      alt: 'The Great Pyramid of Giza under a clear sky',
      author: 'Douwe C. van der Zee',
      ...BY_SA('4.0'),
    },
  ],
  sunflower: [
    {
      file: 'Sunflower fibonacci jg 89 144.jpg',
      title: 'Sunflower seed head',
      where: 'A dried sunflower from Giessen, Germany, with its 89 and 144 spirals marked by the photographer, Josef Gräf.',
      alt: 'A dried sunflower head with seed spirals numbered in black and red',
      author: 'Josef Gräf',
      licence: 'CC BY 2.0 DE',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0/de/',
    },
    {
      file: 'FibonacciChamomile.PNG',
      title: 'Yellow chamomile',
      where: 'The disc florets of Anthemis tinctoria, a European daisy, with the two families of spirals drawn in.',
      alt: 'The centre of a yellow chamomile flower with curved spiral lines drawn over the florets',
      author: 'Alvesgaspar, derivative by RDBury',
      ...BY('2.5'),
    },
  ],
  'fractal-tree': [
    {
      file: 'Corrosion cast of a porpoise lungs at the Royal Veterinary College anatomy museum.JPG',
      title: 'Airways of a lung',
      where: "A resin cast of a porpoise's lungs at the Royal Veterinary College anatomy museum, London. Each airway splits again and again.",
      alt: 'A resin cast of branching lung airways, dense like a tree in winter',
      author: 'John Cummings',
      ...BY_SA('3.0'),
    },
    {
      file: 'Lena River Delta - Landsat 2000.jpg',
      title: 'Lena River delta',
      where: 'Siberia, Russia, seen by the Landsat 7 satellite (USGS EROS). The river branches into hundreds of channels before the Arctic Ocean.',
      alt: 'A false-colour satellite image of a river splitting into many branching channels',
      author: 'NASA / USGS Landsat',
      ...PD,
    },
    {
      file: 'Lightning NOAA.jpg',
      title: 'Lightning',
      where: 'A night thunderstorm photographed for NOAA, the US weather agency. Each stroke forks as it searches for the easiest path to the ground.',
      alt: 'Several forked lightning bolts branching across a night sky',
      author: 'C. Clark, NOAA',
      ...PD,
    },
    {
      file: 'Lichtenberg figure within a acrylic block.jpg',
      title: 'Lichtenberg figure',
      where: 'Electrons fired into an acrylic block by a particle accelerator, then released: the discharge burns a branching tree inside it.',
      alt: 'A glowing branching tree pattern trapped inside a clear acrylic block',
      author: 'Jan1959',
      ...BY_SA('4.0'),
    },
    {
      file: 'Sagrada Família. Interior nau.jpg',
      title: 'Sagrada Família',
      where: 'Barcelona, Spain. Antoni Gaudí designed the columns to branch like trees holding up a forest canopy.',
      alt: 'The nave of the Sagrada Família with tall columns branching near the ceiling',
      author: 'Sagrada Família (official)',
      ...BY_SA('3.0'),
    },
  ],
  'chaos-game': [
    {
      file: 'Cattedrale di Anagni. Pavimento cosmatesco.jpg',
      title: 'Cosmati floor, Anagni Cathedral',
      where: 'Anagni, Italy, 13th century. Cosmati craftsmen cut marble triangles inside triangles, three or four levels deep.',
      alt: 'A medieval inlaid marble floor with geometric triangle and circle patterns',
      author: 'Carlo Ribaudo',
      ...BY_SA('4.0'),
    },
    {
      file: 'Sierpinski Pascal triangle.svg',
      title: "Pascal's triangle, odd numbers shaded",
      where: 'Known in China as Yang Hui’s triangle (1261) and in Europe after Blaise Pascal (1654). Shade the odd numbers in 32 rows and the Sierpinski triangle appears.',
      alt: "Pascal's triangle with odd entries shaded, forming nested triangles",
      author: 'Cmglee',
      ...BY_SA('4.0'),
    },
  ],
  'flower-of-life': [
    {
      file: 'Threshold pavement slab with carpet design from palace of Ashurbanipal. 03.jpg',
      title: 'Assyrian palace threshold',
      where: "Palace of Ashurbanipal, Nineveh (modern Iraq), about 645 BC. A carved stone doorway rug of overlapping-circle rosettes.",
      alt: 'A carved alabaster slab with a grid of rosettes made from overlapping circles',
      author: 'Levi Clancy',
      ...CC0,
    },
    {
      file: 'Temple-of-Osiris Flower-of-Life 02.jpg',
      title: 'Osireion pillar drawing',
      where: 'Abydos, Egypt. Drawn on a granite pillar among Greek-era graffiti, so likely centuries after the temple was built.',
      alt: 'A faint red drawing of overlapping circles on a granite block',
      author: 'Ray Flowers',
      ...BY_SA('3.0'),
    },
  ],
  'metatrons-cube': [
    {
      file: 'Circogonia icosahedra.jpg',
      title: 'Circogonia icosahedra',
      where: 'A radiolarian: ocean plankton with a 20-sided silica skeleton, drawn by Ernst Haeckel in 1887.',
      alt: 'A drawing of a microscopic icosahedral skeleton with spines at each corner',
      author: 'Ernst Haeckel',
      ...CC0,
    },
    {
      file: 'Pyrite from Ampliación a Victoria Mine, Navajún, La Rioja, Spain 2.jpg',
      title: 'Pyrite cubes',
      where: 'Navajún, La Rioja, Spain. Pyrite grows as near-perfect cubes straight out of the rock.',
      alt: 'Shiny metallic cubes of pyrite growing from grey rock',
      author: 'JJ Harrison',
      ...BY_SA('3.0'),
    },
    {
      file: 'Mysterium Cosmographicum solar system model.jpg',
      title: "Kepler's nested solids",
      where: 'Johannes Kepler, Mysterium Cosmographicum, Tübingen, 1596. He fitted the five Platonic solids between the planets’ orbits.',
      alt: 'An engraving of the five Platonic solids nested inside each other within spheres',
      author: 'Johannes Kepler',
      ...PD,
    },
  ],
  penrose: [
    {
      file: 'Ho-Mg-ZnQuasicrystal.jpg',
      title: 'Quasicrystal',
      where: 'A holmium-magnesium-zinc quasicrystal grown at Ames Laboratory, USA. Its atoms follow Penrose-like order that never repeats.',
      alt: 'A small metallic crystal shaped like a dodecahedron with pentagonal faces',
      author: 'Ames Laboratory, US Department of Energy',
      ...PD,
    },
    {
      file: 'Darb-i Imam shrine spandrel.JPG',
      title: 'Darb-i Imam girih tiles',
      where: 'Isfahan, Iran, 1453. Unknown artisans made a ten-fold pattern that is very close to a Penrose tiling.',
      alt: 'Glazed tiles with interlocking ten-pointed star patterns on a mosque spandrel',
      author: 'Unknown artisan, 15th century',
      ...PD,
    },
    {
      file: 'Penrose tiling at Oxford Mathematical Institute.jpg',
      title: 'Penrose paving',
      where: 'The entrance to the Andrew Wiles Building, University of Oxford, UK, paved with Roger Penrose’s own tiles.',
      alt: 'Paving stones in a Penrose rhombus tiling outside a modern building',
      author: 'Pierre Marshall',
      ...CC0,
    },
  ],
  'game-of-life': [
    {
      file: 'Gospers glider gun.gif',
      title: "Gosper's glider gun",
      where: 'Found by Bill Gosper at MIT in 1970: the first pattern that grows forever, firing a new glider every 30 steps.',
      alt: 'An animation of a Game of Life pattern firing small gliders diagonally',
      author: 'Lucas Vieira',
      ...BY_SA('3.0'),
    },
    {
      file: 'OTCA metapixel.gif',
      title: 'Life is Turing complete',
      where: 'The OTCA metapixel, built by Brice Due in 2006: a block of Life cells that acts as one cell of a bigger Life, so Life can run Life, or any computer program.',
      alt: 'Zoomed-out view of a large Game of Life machine made of many smaller patterns',
      author: 'Bryan Lincoln',
      licence: 'MIT licence',
      licenceUrl: 'https://opensource.org/licenses/MIT',
    },
  ],
}
