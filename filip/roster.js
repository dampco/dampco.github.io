// Who is in the game. Edit this list freely: add, remove or reorder names.
//
// PHOTOS: every person has their own folder inside img/, named after them
// in lower case with dashes:
//
//   img/florence-pugh/      img/joey-king/      img/zoe-kravitz/
//
// Drop that person's pictures into their folder. Then either
//   - name them 1.jpg, 2.jpg, 3.jpg ... (no gaps), or
//   - keep any file names and list them in photos.js.
// Anyone without a photo shows as a name tile until you add one.
// Portrait photos work best; faces near the top third stay in frame.

window.ROSTER = {
  florence: 'Florence Pugh',

  challengers: [
    // Actors
    'Joey King',
    'Zendaya',
    'Sydney Sweeney',
    'Ana de Armas',
    'Margot Robbie',
    'Anya Taylor-Joy',
    'Emma Stone',
    'Jenna Ortega',
    'Hailee Steinfeld',
    'Saoirse Ronan',
    'Jennifer Lawrence',
    'Daisy Edgar-Jones',
    'Ayo Edebiri',
    'Elizabeth Olsen',
    'Alexandra Daddario',
    'Keke Palmer',
    'Lily James',
    'Emma Watson',
    'Scarlett Johansson',
    'Emily Blunt',
    'Gal Gadot',
    'Blake Lively',
    'Emilia Clarke',
    'Brie Larson',
    'Dakota Johnson',
    'Elle Fanning',
    'Lili Reinhart',
    'Camila Mendes',
    'Madelyn Cline',
    'Phoebe Dynevor',
    'Rachel Zegler',
    'Millie Bobby Brown',
    'Sadie Sink',
    'Maya Hawke',
    'Hunter Schafer',
    'Alexa Demie',
    'Lily Collins',
    'Mila Kunis',
    'Amanda Seyfried',
    'Aubrey Plaza',
    'Jodie Comer',
    'Vanessa Kirby',
    'Daisy Ridley',
    'Priyanka Chopra',
    'Eiza González',
    'Mikey Madison',
    'Sophie Turner',
    'Margaret Qualley',
    'Rachel Sennott',
    'Anne Hathaway',
    'Bryce Dallas Howard',
    'Jessica Chastain',
    'Keira Knightley',
    'Rebecca Ferguson',

    // Musicians
    'Dua Lipa',
    'Sabrina Carpenter',
    'Taylor Swift',
    'Rihanna',
    'Ariana Grande',
    'Billie Eilish',
    'Olivia Rodrigo',
    'Selena Gomez',
    'Camila Cabello',
    'Tate McRae',
    'Gracie Abrams',
    'Charli XCX',
    'Kacey Musgraves',
    'Rosalía',
    'Karol G',
    'Adele',

    // Influencers, models and athletes
    'Alix Earle',
    'Addison Rae',
    'Kendall Jenner',
    'Kylie Jenner',
    'Hailey Bieber',
    'Gigi Hadid',
    'Bella Hadid',
    'Emily Ratajkowski',
    'Livvy Dunne',
  ],

  // Paste the Google Apps Script web app URL here to record picks privately.
  // Leave empty and picks simply wait in Filip's browser until you add it.
  statsEndpoint: 'https://script.google.com/macros/s/AKfycbz-KnnLwR0cm3FtuZDXWp8-feTwXn-2boRBxk47ZXfg2BagufAs4x9F_Nk5BIgX0ldtfw/exec',

  imageFolder: 'img/',
  maxPhotosPerPerson: 40
};
