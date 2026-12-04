// Italiano. Use this file as the template for a new language:
//   ui      interface strings (every key in en.js)
//   pieces  per piece id: title, group, blurb, tryThis, params (control labels by key),
//           options (select choices by key, then value), actions (buttons by id),
//           labels (words drawn on the canvas)
//   life    Life examples by Commons file name: title, where, alt
// Anything left out falls back to English.
export default {
  code: 'it',
  name: 'Italiano',
  short: 'IT',
  ui: {
    tagline: 'Studi in movimento su proporzione, ricorsione ed emergenza. Scegli un pezzo e gioca.',
    language: 'Lingua',
    catalogue: 'Catalogo',
    previousPiece: 'Pezzo precedente',
    nextPiece: 'Pezzo successivo',
    animated: '{title}, animato',
    play: 'Avvia',
    pause: 'Pausa',
    fullScreen: 'Schermo intero',
    tryThis: 'Prova così',
    reset: 'Ripristina i valori predefiniti',
    lifeExamples: 'Esempi dal vero',
    via: 'da',
    footer: 'Realizzato con React e Canvas 2D puro. Ogni pezzo è un piccolo file in {path}.',
  },

  pieces: {
    'golden-spiral': {
      title: 'Spirale aurea',
      group: 'Proporzione',
      blurb:
        'Dividi due numeri di Fibonacci vicini (8/5, 13/8, 21/13…) e il risultato si avvicina a φ ≈ 1,618. Un rettangolo con questo rapporto contiene un quadrato più una copia più piccola di sé stesso, quindi l’immagine può zoomare all’infinito senza cambiare.',
      tryThis: [
        'Guarda un giro completo: la vista si è ridotta esattamente di φ⁴ ≈ 6,85, eppure sembra identica.',
        'Nascondi i quadrati per vedere solo la spirale, poi nascondi la spirale per vedere la tassellatura.',
      ],
      params: { speed: 'Velocità dello zoom', squares: 'Quadrati', spiral: 'Spirale' },
    },
    sunflower: {
      title: 'Semi di girasole',
      group: 'Proporzione',
      blurb:
        'Ogni nuovo seme è ruotato di 137,5° rispetto al precedente: l’angolo aureo, 360° diviso φ². Non ripete mai una direzione, così i semi si impacchettano senza vuoti e l’occhio vede bracci a spirale in numeri di Fibonacci.',
      tryThis: [
        'Sposta l’angolo a 137,0° o 138,0°: compaiono subito raggi dritti e vuoti.',
        'Traccia 21 bracci, poi 34: le due famiglie di spirali ci sono entrambe, una per verso, proprio come in un vero girasole.',
      ],
      params: { angle: 'Rotazione per seme', seeds: 'Semi', arms: 'Traccia i bracci a spirale' },
      options: { arms: { 0: 'No' } },
    },
    'flower-of-life': {
      title: 'Fiore della Vita',
      group: 'Geometria sacra',
      blurb:
        'Cerchi uguali, ciascuno centrato sul bordo del precedente. Un anello di sei attorno al centro è il Seme della Vita; due anelli formano il Fiore della Vita a 19 cerchi, inciso in templi dall’Egitto alla Cina. Le sovrapposizioni formano petali a mandorla, le «vesica».',
      tryThis: [
        'Con 1 anello vedi il Seme della Vita, con 2 il Fiore classico.',
        'Passa sopra un cerchio per seguirlo tra i petali sovrapposti.',
      ],
      params: { rings: 'Anelli', spin: 'Rotazione', border: 'Cerchio esterno' },
      actions: { replay: 'Ridisegna' },
    },
    'metatrons-cube': {
      title: 'Cubo di Metatron',
      group: 'Geometria sacra',
      blurb:
        'Tredici cerchi uguali (il Frutto della Vita), poi una linea retta da ogni centro a ogni altro: 78 linee. Nella rete si nascondono ombre piatte di solidi 3D, ed è per questo che è stato collegato ai mattoni del mondo di Platone.',
      tryThis: [
        'Lascialo scorrere, oppure scegli un solido da tenere evidenziato.',
        'Spegni i cerchi per vedere solo le 78 linee.',
      ],
      params: { reveal: 'Evidenzia', circles: 'Cerchi', spin: 'Rotazione' },
      options: { reveal: { cycle: 'A rotazione', none: 'Nessuno', cube: 'Cubo', star: 'Tetraedro stellato', octa: 'Ottaedro', innerCube: 'Cubo nel cubo' } },
      actions: { replay: 'Ridisegna' },
      labels: { cube: 'Cubo', star: 'Tetraedro stellato', octa: 'Ottaedro', innerCube: 'Cubo nel cubo' },
    },
    'fractal-tree': {
      title: 'Albero ricorsivo',
      group: 'Ricorsione',
      blurb:
        'Una sola regola, applicata al proprio risultato: ogni ramo finisce facendo crescere due rami più piccoli. A dodici livelli sono 4.095 rami da poche righe di codice, e la stessa forma si ritrova in fiumi, polmoni e fulmini.',
      tryThis: [
        'Muoviti sull’immagine per piegare i rami: l’angolo segue il puntatore.',
        'Imposta l’angolo a 90° e il rapporto a 0,71 (1/√2): l’albero diventa un albero H, un frattale usato per cablare i chip.',
      ],
      params: { depth: 'Profondità', angle: 'Angolo dei rami', ratio: 'Rapporto di riduzione', wind: 'Vento' },
    },
    'chaos-game': {
      title: 'Gioco del caos',
      group: 'Ricorsione',
      blurb:
        'Scegli un vertice a caso e salta a metà strada verso di esso. Ancora, e ancora. I punti non cadono mai a caso: costruiscono il triangolo di Sierpiński, una forma fatta di tre copie di sé grandi la metà, all’infinito.',
      tryThis: [
        'Prova 5 vertici con un salto di 0,62 (1/φ): un pentagono di pentagoni.',
        'Il quadrato con «niente ripetizioni» trasforma il rumore in un pizzo di quadrati annidati.',
        'Quasi tutti gli altri salti sfocano la forma in nebbia o in copie sovrapposte.',
      ],
      params: {
        corners: 'Vertici',
        jump: 'Salto verso il vertice',
        noRepeat: 'Niente ripetizioni (mai lo stesso vertice due volte)',
        rate: 'Punti per fotogramma',
      },
      actions: { clear: 'Ricomincia' },
    },
    'game-of-life': {
      title: 'Gioco della Vita',
      group: 'Emergenza',
      blurb:
        'Una griglia di celle, vive o morte. A ogni passo una cella viva sopravvive con 2 o 3 vicine vive, e una cella morta nasce con esattamente 3. Nient’altro è programmato, eppure gli alianti viaggiano, i cannoni sparano e gli schemi possono calcolare.',
      tryThis: [
        'Trascina sulla griglia per disegnare celle, anche mentre è in corso.',
        'Carica il cannone di alianti e conta: spara un nuovo aliante ogni 30 generazioni.',
        'Acorn parte da 7 celle e continua a cambiare per oltre 5.000 generazioni.',
      ],
      params: { speed: 'Generazioni / sec', cell: 'Dimensione cella', trails: 'Scie' },
      actions: { random: 'Casuale', gun: 'Cannone di alianti', acorn: 'Acorn', clear: 'Svuota' },
      labels: { generation: 'Generazione {n}' },
    },
    penrose: {
      title: 'Tassellatura di Penrose',
      group: 'Anomalie',
      blurb:
        'Due rombi, uno sottile e uno spesso, coprono il piano all’infinito senza che il disegno si ripeta mai. Ha una simmetria di ordine cinque, impossibile per una tassellatura periodica. Nel 1982 lo stesso ordine è comparso in vere leghe metalliche: i quasicristalli.',
      tryThis: [
        'Contali: le tessere spesse superano quelle sottili secondo il rapporto aureo, 1,618 a 1.',
        'Aumenta le generazioni per vedere ogni tessera dividersi in copie più piccole delle due forme.',
        'Passa sopra con il puntatore per illuminare le tessere vicine.',
      ],
      params: { gens: 'Generazioni', wave: 'Onda di luce', spin: 'Rotazione' },
    },
  },

  life: {
    'Romanesco Brassica oleracea Richard Bartz.jpg': {
      title: 'Broccolo romanesco',
      where: 'Un ortaggio coltivato in Italia almeno dal XVI secolo. Le sue cime stanno su spirali in numeri di Fibonacci, e ogni cima ripete l’intera testa.',
      alt: 'Una testa di broccolo romanesco verde lime fatta di cime appuntite a spirale',
    },
    'De divina proportione - Illustration 11, crop.jpg': {
      title: 'De divina proportione',
      where: 'Il libro di Luca Pacioli sulla sezione aurea, Venezia, 1509. I solidi sono disegnati da Leonardo da Vinci.',
      alt: 'Una xilografia di un solido geometrico cavo disegnato come struttura aperta',
    },
    'Parthenon.jpg': {
      title: 'Partenone',
      where: 'Atene, Grecia, 447–432 a.C., degli architetti Ictino e Callicrate. Il legame con la sezione aurea è discusso: nessuna fonte antica lo cita e il risultato dipende da dove si misura.',
      alt: 'Le colonne di marmo e il frontone del Partenone sull’Acropoli',
    },
    'Great Pyramid of Giza - Pyramid of Khufu.jpg': {
      title: 'Grande Piramide di Giza',
      where: 'Giza, Egitto, costruita per il faraone Cheope intorno al 2560 a.C. Il rapporto tra apotema e metà base è vicino a φ, ma per la maggior parte degli studiosi deriva dalle unità di pendenza egizie, non da un progetto.',
      alt: 'La Grande Piramide di Giza sotto un cielo limpido',
    },
    'Sunflower fibonacci jg 89 144.jpg': {
      title: 'Capolino di girasole',
      where: 'Un girasole essiccato di Gießen, Germania, con le sue 89 e 144 spirali segnate dal fotografo, Josef Gräf.',
      alt: 'Un capolino di girasole essiccato con le spirali di semi numerate in nero e rosso',
    },
    'FibonacciChamomile.PNG': {
      title: 'Camomilla dei tintori',
      where: 'I fiori del disco di Anthemis tinctoria, una margherita europea, con le due famiglie di spirali disegnate sopra.',
      alt: 'Il centro di un fiore di camomilla gialla con linee a spirale disegnate sui fiori',
    },
    'Corrosion cast of a porpoise lungs at the Royal Veterinary College anatomy museum.JPG': {
      title: 'Vie aeree di un polmone',
      where: 'Un calco in resina dei polmoni di una focena al museo di anatomia del Royal Veterinary College, Londra. Ogni via aerea si divide ancora e ancora.',
      alt: 'Un calco in resina di vie aeree ramificate, fitto come un albero d’inverno',
    },
    'Lena River Delta - Landsat 2000.jpg': {
      title: 'Delta del fiume Lena',
      where: 'Siberia, Russia, visto dal satellite Landsat 7 (USGS EROS). Il fiume si ramifica in centinaia di canali prima del Mar Glaciale Artico.',
      alt: 'Un’immagine satellitare in falsi colori di un fiume che si divide in molti canali ramificati',
    },
    'Lightning NOAA.jpg': {
      title: 'Fulmini',
      where: 'Un temporale notturno fotografato per la NOAA, l’agenzia meteorologica degli Stati Uniti. Ogni scarica si biforca cercando la via più facile verso terra.',
      alt: 'Diversi fulmini biforcati che si ramificano nel cielo notturno',
    },
    'Lichtenberg figure within a acrylic block.jpg': {
      title: 'Figura di Lichtenberg',
      where: 'Elettroni sparati in un blocco di acrilico da un acceleratore di particelle e poi liberati: la scarica incide un albero ramificato al suo interno.',
      alt: 'Un albero ramificato luminoso intrappolato in un blocco di acrilico trasparente',
    },
    'Sagrada Família. Interior nau.jpg': {
      title: 'Sagrada Família',
      where: 'Barcellona, Spagna. Antoni Gaudí ha disegnato le colonne perché si ramificassero come alberi che reggono la volta di una foresta.',
      alt: 'La navata della Sagrada Família con alte colonne che si ramificano vicino al soffitto',
    },
    'Cattedrale di Anagni. Pavimento cosmatesco.jpg': {
      title: 'Pavimento cosmatesco, Cattedrale di Anagni',
      where: 'Anagni, Italia, XIII secolo. I maestri Cosmati tagliarono triangoli di marmo dentro triangoli, per tre o quattro livelli.',
      alt: 'Un pavimento medievale in marmo intarsiato con motivi geometrici di triangoli e cerchi',
    },
    'Sierpinski Pascal triangle.svg': {
      title: 'Triangolo di Tartaglia, numeri dispari evidenziati',
      where: 'In Cina è il triangolo di Yang Hui (1261), in Italia di Tartaglia, in Europa di Pascal (1654). Evidenzia i dispari in 32 righe e appare il triangolo di Sierpiński.',
      alt: 'Il triangolo di Tartaglia con i numeri dispari evidenziati, che formano triangoli annidati',
    },
    'Threshold pavement slab with carpet design from palace of Ashurbanipal. 03.jpg': {
      title: 'Soglia del palazzo assiro',
      where: 'Palazzo di Assurbanipal, Ninive (oggi Iraq), circa 645 a.C. Un tappeto di pietra scolpito sulla soglia, con rosette di cerchi sovrapposti.',
      alt: 'Una lastra di alabastro scolpita con una griglia di rosette fatte di cerchi sovrapposti',
    },
    'Temple-of-Osiris Flower-of-Life 02.jpg': {
      title: 'Disegno su un pilastro dell’Osireion',
      where: 'Abido, Egitto. Tracciato su un pilastro di granito tra graffiti di epoca greca, quindi probabilmente secoli dopo la costruzione del tempio.',
      alt: 'Un tenue disegno rosso di cerchi sovrapposti su un blocco di granito',
    },
    'Circogonia icosahedra.jpg': {
      title: 'Circogonia icosahedra',
      where: 'Un radiolare: plancton marino con uno scheletro di silice a 20 facce, disegnato da Ernst Haeckel nel 1887.',
      alt: 'Il disegno di uno scheletro microscopico a icosaedro con spine su ogni vertice',
    },
    'Pyrite from Ampliación a Victoria Mine, Navajún, La Rioja, Spain 2.jpg': {
      title: 'Cubi di pirite',
      where: 'Navajún, La Rioja, Spagna. La pirite cresce in cubi quasi perfetti direttamente dalla roccia.',
      alt: 'Cubi metallici lucidi di pirite che crescono da una roccia grigia',
    },
    'Mysterium Cosmographicum solar system model.jpg': {
      title: 'I solidi annidati di Keplero',
      where: 'Giovanni Keplero, Mysterium Cosmographicum, Tubinga, 1596. Inserì i cinque solidi platonici tra le orbite dei pianeti.',
      alt: 'Un’incisione dei cinque solidi platonici annidati l’uno nell’altro dentro sfere',
    },
    'Ho-Mg-ZnQuasicrystal.jpg': {
      title: 'Quasicristallo',
      where: 'Un quasicristallo di olmio, magnesio e zinco cresciuto all’Ames Laboratory, USA. I suoi atomi seguono un ordine simile a Penrose che non si ripete mai.',
      alt: 'Un piccolo cristallo metallico a forma di dodecaedro con facce pentagonali',
    },
    'Darb-i Imam shrine spandrel.JPG': {
      title: 'Piastrelle girih del Darb-i Imam',
      where: 'Isfahan, Iran, 1453. Artigiani sconosciuti crearono un motivo a simmetria dieci molto vicino a una tassellatura di Penrose.',
      alt: 'Piastrelle smaltate con stelle a dieci punte intrecciate sul pennacchio di una moschea',
    },
    'Penrose tiling at Oxford Mathematical Institute.jpg': {
      title: 'Pavimentazione di Penrose',
      where: 'L’ingresso dell’Andrew Wiles Building, Università di Oxford, Regno Unito, pavimentato con le tessere di Roger Penrose.',
      alt: 'Lastre di pavimentazione in una tassellatura di rombi di Penrose davanti a un edificio moderno',
    },
    'Gospers glider gun.gif': {
      title: 'Il cannone di alianti di Gosper',
      where: 'Scoperto da Bill Gosper al MIT nel 1970: il primo schema che cresce all’infinito, sparando un nuovo aliante ogni 30 passi.',
      alt: 'Un’animazione di uno schema del Gioco della Vita che spara piccoli alianti in diagonale',
    },
    'OTCA metapixel.gif': {
      title: 'Il Gioco della Vita è Turing-completo',
      where: 'Il metapixel OTCA, costruito da Brice Due nel 2006: un blocco di celle che funziona come una cella di un Gioco della Vita più grande, così la Vita può eseguire la Vita, o qualsiasi programma.',
      alt: 'Vista ingrandita di una grande macchina del Gioco della Vita fatta di molti schemi più piccoli',
    },
  },
}
