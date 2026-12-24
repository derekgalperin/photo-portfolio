// Everything you'd normally change lives here: captions, order and series.
// Each photo: [width, height, caption, alt text]. Files are photos/<name>.jpg and photos/<name>-thumb.jpg
const PHOTOS = {
  dunk: [1340, 892, 'Kent State finishes at the rim against Ohio.', 'A Kent State player dunks over a defender, seen from the floor below the basket'],
  dive: [1340, 888, 'A Kent State player goes airborne over an Akron defender.', 'A basketball player in gold flies horizontally above an opponent falling to the court'],
  pitcher: [1139, 892, 'A Kent State pitcher delivers, shot at a slow shutter speed.', 'A pitcher blurred by motion as the ball streaks toward the camera'],
  gymnast: [1139, 892, 'A Kent State gymnast mid-rotation.', 'A gymnast in blue, horizontal in the air beneath the scoreboard'],
  confetti: [1340, 892, 'Streamers fall over graduates at Kent State commencement.', 'Graduates in caps look up as blue and gold streamers fall'],
  graduate: [1340, 892, 'A graduate during commencement.', 'Close portrait of a graduate in cap and gown looking up'],
  silhouettes: [1340, 892, 'A candlelight walk crosses campus at night.', 'Black and white: people carrying candles silhouetted against a columned building'],
  derby: [1290, 892, 'Lining up a run at the Soap Box Derby.', 'A man points down the track over the shoulder of a young driver in a derby car'],
  lacrosse: [1340, 892, 'Kent State lacrosse under the lights.', 'Two lacrosse players collide at speed'],
  football: [1340, 892, 'Kent State meets the Wofford defense in the rain.', 'A Kent State football player is hit by a Wofford defender as rain falls'],
  coach: [1340, 858, 'The sideline at the MAC Tournament.', 'A man crouches at the edge of the court with his face in his hands'],
  boat: [1067, 833, 'A panning shot at dusk.', 'A red motorboat, sharp against blurred water and a pink sky'],
  porsche: [1340, 892, 'Porsche 911 GT3.', 'A grey Porsche photographed head-on at bumper height'],
  interior: [1340, 892, 'Looking through a row of parked coupes.', 'Red and tan leather seats seen through the windows of several cars'],
  theatre: [1340, 892, 'A musical number, mid-song.', 'A performer in a red striped shirt points up while standing on a flame-painted car'],
  runway: [1340, 892, 'On the runway at a fashion show.', 'A model in a purple gown walks a runway between rows of seated guests'],
  conductor: [1340, 892, 'A conductor leads the ensemble.', 'A conductor in black raises a baton in front of a piano and flutist'],
  phonebox: [1139, 892, 'Afternoon shadow.', 'A red telephone box and its long shadow on a pale textured wall'],
  statue: [1139, 892, 'Statue in silhouette.', 'Silhouette of a statue against an orange and blue sky'],
  flame: [1113, 892, 'A chemistry demonstration.', 'Two people in lab coats and costume wings hold a column of fire'],
  blimp: [1340, 892, 'Flash meets the Goodyear Blimp.', 'The Kent State mascot spreads its arms in front of the Goodyear Blimp'],
  floor: [1139, 892, 'Kent State reaches for a loose ball against Miami.', 'A basketball player on the floor stretches for a loose ball'],
  golf: [1139, 892, 'Reading the green.', 'A golfer crouches to place her ball beneath a large American flag'],
  atv: [1340, 822, 'A man and his dogs cross a hillside pasture.', 'A man drives a muddy ATV with three dogs across a green hillside'],
  lighthouse: [1139, 892, 'Harbor traffic.', 'Boats pass a weathered lighthouse with a red roof'],
  dance: [1340, 750, 'Mid-spin in the crowd.', 'A dancer spins, the long white fringe of her hat flying outward'],
  wing: [590, 892, 'Porsche 911 GT3 RS.', 'The rear wing and white bodywork of a Porsche beside a red tool chest'],
  corvette: [1340, 834, 'C5 Corvette on a rooftop.', 'A red Corvette seen head-on with a brick church behind it'],
};

// Opening photos, with the point that must stay in view when the frame is cropped.
const OPENING = [['dunk', '45% 30%'], ['dive', '72% 40%'], ['confetti', '60% 60%'], ['silhouettes', '50% 45%'], ['boat', '55% 60%']];

// Homepage sequence. Each inner list is one row.
const WORK = [
  ['dive'], ['pitcher', 'gymnast'], ['confetti'], ['graduate', 'silhouettes'], ['derby'],
  ['lacrosse', 'football'], ['dunk'], ['flame', 'conductor'], ['theatre'], ['coach'],
  ['wing', 'porsche'], ['atv'], ['phonebox', 'boat'],
];

const SERIES = [
  { id: 'game-day', title: 'Game day', cover: 'pitcher', at: '55% 50%', text: 'Basketball, football, lacrosse, baseball, gymnastics and golf, mostly from the Kent State sidelines.',
    rows: [['dunk'], ['floor', 'dive'], ['football'], ['pitcher', 'gymnast'], ['lacrosse'], ['coach', 'golf']] },
  { id: 'campus', title: 'Campus', cover: 'graduate', at: '68% 50%', text: 'Ceremonies, performances and ordinary days around Kent State University.',
    rows: [['confetti'], ['graduate', 'silhouettes'], ['dance'], ['runway', 'conductor'], ['theatre'], ['flame', 'blimp']] },
  { id: 'cars', title: 'Cars', cover: 'wing', at: '70% 40%', text: 'Showroom details and location portraits.',
    rows: [['porsche'], ['wing', 'interior'], ['corvette']] },
  { id: 'on-the-road', title: 'On the road', cover: 'phonebox', at: '12% 100%', text: 'Unassigned photos from traveling: people at work, weather and light.',
    rows: [['atv'], ['phonebox', 'boat'], ['lighthouse', 'statue']] },
];
