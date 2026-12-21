/* KAYA data: muscles, exercise library, activities, targets.
   Exercise format: "Name|tags"  tags: c = compound, i = isolation,
   injury flags s shoulder, k knee, b lower back, w wrist, e elbow, n neck, a = advanced.
   Sources: NSCA Essentials of S&C, ExRx exercise directory, ACSM guidelines,
   Compendium of Physical Activities (METs), ICMR-NIN 2020 nutrient requirements. */
window.K = window.K || {};
(function (K) {
  K.MUSCLES = {
    chest: 'Chest', shoulders: 'Shoulders', biceps: 'Biceps', triceps: 'Triceps',
    forearms: 'Forearms', abs: 'Abs', obliques: 'Obliques', upperback: 'Upper back',
    lats: 'Lats', lowerback: 'Lower back', glutes: 'Glutes', quads: 'Quads',
    hamstrings: 'Hamstrings', calves: 'Calves'
  };

  const L = {
    chest: {
      'Presses': ['Barbell bench press|cs', 'Incline barbell press|cs', 'Flat dumbbell press|c', 'Incline dumbbell press|c', 'Decline barbell press|cs', 'Machine chest press|c', 'Smith machine bench press|c', 'Landmine press|c', 'Floor press|c', 'Close-grip bench press|cwe'],
      'Flys': ['Pec deck|i', 'Cable crossover|i', 'Dumbbell fly|is', 'Incline dumbbell fly|is', 'Low-to-high cable fly|i', 'High-to-low cable fly|i'],
      'Bodyweight & other': ['Push-up|cw', 'Incline push-up|c', 'Decline push-up|cw', 'Chest dips|cse', 'Svend press|i', 'Dumbbell pullover|is']
    },
    shoulders: {
      'Presses': ['Seated dumbbell shoulder press|cs', 'Machine shoulder press|c', 'Standing barbell overhead press|csb', 'Arnold press|cs', 'Landmine shoulder press|c', 'Push press|csba', 'Pike push-up|csw'],
      'Side delts': ['Dumbbell lateral raise|i', 'Cable lateral raise|i', 'Machine lateral raise|i', 'Lean-away lateral raise|i', 'Wide-grip upright row|csw'],
      'Front delts': ['Dumbbell front raise|i', 'Plate front raise|i', 'Cable front raise|i'],
      'Rear delts': ['Reverse pec deck|i', 'Face pull|i', 'Cable rear delt fly|i', 'Bent-over rear delt raise|ib', 'Band pull-apart|i', 'Incline Y-raise|i', 'Cuban press|is']
    },
    biceps: {
      'Curls': ['Barbell curl|iw', 'EZ-bar curl|i', 'Dumbbell curl|i', 'Alternating dumbbell curl|i', 'Incline dumbbell curl|is', 'Preacher curl|ie', 'Machine preacher curl|i', 'Cable curl|i', 'Concentration curl|i', 'Spider curl|i', 'Bayesian cable curl|i', 'Drag curl|i', 'High cable curl|i', '21s barbell curl|iw', 'Band curl|i'],
      'Hammer & reverse': ['Hammer curl|i', 'Cable rope hammer curl|i', 'Cross-body hammer curl|i', 'Reverse curl|iw', 'Zottman curl|i'],
      'Compound': ['Chin-up|cs']
    },
    triceps: {
      'Pushdowns': ['Rope pushdown|i', 'Straight-bar pushdown|iw', 'Reverse-grip pushdown|i', 'Single-arm pushdown|i', 'Cross-body cable extension|i'],
      'Overhead': ['Overhead cable extension|is', 'Overhead dumbbell extension|ise', 'Overhead EZ-bar extension|ise'],
      'Lying & machine': ['EZ-bar skull crusher|ie', 'Dumbbell skull crusher|ie', 'Tate press|ie', 'JM press|cea', 'Machine triceps extension|i', 'Dumbbell kickback|i', 'Cable kickback|i'],
      'Compound': ['Close-grip bench press|cw', 'Parallel-bar dips|cse', 'Machine dips|c', 'Bench dips|cs', 'Diamond push-up|cw', 'Close-grip push-up|cw']
    },
    forearms: {
      'Wrist work': ['Wrist curl|iw', 'Reverse wrist curl|iw', 'Behind-the-back wrist curl|iw', 'Cable wrist curl|iw', 'Wrist roller|iw', 'Dumbbell pronation-supination|i', 'Finger curls|iw'],
      'Grip & carries': ["Farmer's carry|c", 'Suitcase carry|cb', 'Dead hang|is', 'Towel hang|is', 'Plate pinch|i', 'Static barbell hold|i', 'Fat-grip dumbbell hold|i', 'Hand gripper squeezes|i', 'Kettlebell bottoms-up hold|is', 'Rice-bucket grip|i'],
      'Curls': ['Hammer curl|i', 'Reverse curl|iw', 'Zottman curl|i']
    },
    abs: {
      'Crunch & raise': ['Cable crunch|i', 'Machine crunch|i', 'Crunch|in', 'Reverse crunch|i', 'Hanging knee raise|is', 'Hanging leg raise|isa', "Captain's chair knee raise|i", 'Lying leg raise|ib', 'Decline sit-up|ibn', 'Toe-touch crunch|in', 'Stability ball crunch|i', 'V-up|iba', 'Flutter kicks|ib'],
      'Hold & brace': ['Plank|i', 'Weighted plank|i', 'Dead bug|i', 'Hollow body hold|i', 'Ab wheel rollout|iba', 'Body saw|is', 'L-sit hold|iwa', 'Mountain climber|cw']
    },
    obliques: {
      'Rotation': ['Cable woodchop high to low|i', 'Cable woodchop low to high|i', 'Russian twist|ib', 'Landmine rotation|cb', 'Kneeling cable twist|i', 'Medicine ball side throw|cs', 'Windshield wipers|iba'],
      'Anti-rotation & side': ['Pallof press|i', 'Side plank|is', 'Side plank reach-through|is', 'Copenhagen plank|ik', 'Stir the pot|is', 'Suitcase carry|cb'],
      'Bends & crunches': ['Dumbbell side bend|ib', 'Cable side bend|i', 'Oblique crunch|in', 'Heel touches|in', 'Bicycle crunch|in', 'Hanging oblique knee raise|is', 'Side-lying leg raise|i']
    },
    upperback: {
      'Rows': ['Seated cable row|c', 'Chest-supported dumbbell row|c', 'Machine row|c', 'Barbell row|cb', 'T-bar row|cb', 'Wide-grip seated row|c', 'Seal row|c', 'Inverted row|c', 'Pendlay row|cba', 'Meadows row|cb', 'Kroc row|cba'],
      'Traps': ['Dumbbell shrug|in', 'Barbell shrug|in', 'Trap-bar shrug|i', 'Cable shrug|i', "Farmer's carry|c", 'Rack pull|cba', 'Snatch-grip high pull|cswa'],
      'Rear & mid': ['Face pull|i', 'Reverse pec deck|i', 'Prone Y-T-W raise|i', 'Band pull-apart|i']
    },
    lats: {
      'Pulldowns & pull-ups': ['Lat pulldown|c', 'Close-grip lat pulldown|c', 'Neutral-grip pulldown|c', 'Single-arm cable pulldown|c', 'Kneeling single-arm pulldown|c', 'Assisted pull-up machine|c', 'Band-assisted pull-up|c', 'Pull-up|cs', 'Neutral-grip pull-up|cs', 'Chin-up|cs', 'Scapular pull-up|is'],
      'Rows': ['Single-arm dumbbell row|c', 'Close-grip cable row|c', 'Half-kneeling cable row|c', 'Underhand barbell row|cb', 'High row machine|c'],
      'Straight-arm': ['Straight-arm cable pulldown|i', 'Rope straight-arm pulldown|i', 'Lat prayer|i', 'Machine pullover|i', 'Dumbbell pullover|is', 'Bench lat pullover|is']
    },
    lowerback: {
      'Hinges': ['Romanian deadlift|cb', 'Deadlift|cba', 'Trap-bar deadlift|cb', 'Single-leg Romanian deadlift|cb', 'Good morning|cba', 'Seated good morning|ib', 'Rack pull|cba', 'Kettlebell swing|cb', 'Cable pull-through|c'],
      'Extensions': ['Back extension|ib', '45° hip extension|ib', 'Reverse hyperextension|ib', 'Superman hold|ib', 'Jefferson curl (light)|iba'],
      'Stability': ['Bird dog|i', 'Dead bug|i', 'Glute bridge|c', 'Side plank|is', 'Prone swimmers|i', 'Cat-cow|i']
    },
    glutes: {
      'Thrusts & bridges': ['Barbell hip thrust|c', 'Smith machine hip thrust|c', 'Single-leg hip thrust|c', 'Glute bridge|c', 'Frog pump|i'],
      'Lunges & squats': ['Bulgarian split squat|ck', 'Walking lunge|ck', 'Reverse lunge|ck', 'Curtsy lunge|ck', 'Step-up|ck', 'Sumo squat|ck'],
      'Hinges': ['Romanian deadlift|cb', 'Sumo deadlift|cb', 'Cable pull-through|c', 'Kettlebell swing|cb', '45° back extension, glute focus|ib'],
      'Isolation': ['Hip abduction machine|i', 'Glute kickback machine|i', 'Cable kickback|i', 'Banded lateral walk|i', 'Fire hydrant|i', 'Donkey kick|i']
    },
    quads: {
      'Squats': ['Barbell back squat|ckb', 'Front squat|ckbw', 'Goblet squat|ck', 'Hack squat|ck', 'Smith machine squat|ck', 'Pendulum squat|ck', 'Belt squat|ck', 'Box squat|ck', 'Heel-elevated goblet squat|ck', 'Cyclist squat|ck', 'Jump squat|cka'],
      'Machines': ['Leg press|ck', 'Single-leg leg press|ck', 'Leg extension|ik', 'Sissy squat|ika'],
      'Single-leg': ['Bulgarian split squat|ck', 'Split squat|ck', 'Walking lunge|ck', 'Reverse lunge|ck', 'Step-up|ck'],
      'Isometric': ['Wall sit|ik', 'Spanish squat|i']
    },
    hamstrings: {
      'Curls': ['Lying leg curl|i', 'Seated leg curl|i', 'Single-leg lying leg curl|i', 'Standing cable leg curl|i', 'Stability ball leg curl|i', 'Sliding leg curl|i', 'Banded leg curl|i', 'Nordic curl|ika', 'Glute-ham raise|ika'],
      'Hinges': ['Romanian deadlift|cb', 'Dumbbell Romanian deadlift|cb', 'Stiff-leg deadlift|cb', 'Single-leg Romanian deadlift|cb', 'B-stance Romanian deadlift|cb', 'Good morning|cba', 'Sumo deadlift|cb', 'Trap-bar deadlift|cb', 'Kettlebell swing|cb', 'Cable pull-through|c'],
      'Other': ['45° back extension, hamstring focus|ib', 'Single-leg glute bridge|c']
    },
    calves: {
      'Straight-knee': ['Standing calf raise machine|i', 'Smith machine calf raise|i', 'Leg press calf raise|ik', 'Barbell standing calf raise|ib', 'Single-leg dumbbell calf raise|i', 'Single-leg calf raise on step|i', 'Donkey calf raise|ib', 'Hack squat calf raise|i', 'Stair calf raise|i', 'Walking calf raise|i'],
      'Bent-knee': ['Seated calf raise|i', 'Seated dumbbell calf raise|i', 'Bent-knee calf raise|i'],
      'Other': ['Tibialis raise|i', 'Calf raise hold|i', 'Banded ankle flexion|i', "Farmer's walk on toes|i", 'Jump rope|ck', 'Pogo hops|cka', 'Box jumps|cka']
    }
  };

  // Build exercise objects: id = muscle:slug
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  K.EX = {}; // muscle -> [{id,name,group,comp,inj:[],adv}]
  for (const m in L) {
    K.EX[m] = [];
    for (const g in L[m]) for (const raw of L[m][g]) {
      const [name, t] = raw.split('|');
      K.EX[m].push({
        id: m + ':' + slug(name), m, name, group: g, comp: t[0] === 'c',
        inj: [...t.slice(1)].filter(x => 'skbwen'.includes(x)), adv: t.includes('a')
      });
    }
  }
  K.INJURIES = { s: 'Shoulder', k: 'Knee', b: 'Lower back', w: 'Wrist', e: 'Elbow', n: 'Neck' };

  // Staples: preferred defaults in order (NSCA: big compounds first, then isolation)
  K.STAPLES = {
    chest: ['Barbell bench press', 'Incline dumbbell press', 'Machine chest press', 'Cable crossover', 'Pec deck'],
    shoulders: ['Seated dumbbell shoulder press', 'Dumbbell lateral raise', 'Cable lateral raise', 'Reverse pec deck', 'Machine shoulder press'],
    biceps: ['EZ-bar curl', 'Incline dumbbell curl', 'Hammer curl', 'Cable curl', 'Preacher curl'],
    triceps: ['Rope pushdown', 'Overhead cable extension', 'EZ-bar skull crusher', 'Machine dips', 'Dumbbell kickback'],
    forearms: ['Wrist curl', 'Reverse wrist curl', "Farmer's carry", 'Dead hang', 'Plate pinch'],
    abs: ['Cable crunch', 'Hanging knee raise', 'Plank', 'Dead bug', 'Reverse crunch'],
    obliques: ['Pallof press', 'Cable woodchop high to low', 'Side plank', 'Dumbbell side bend', 'Russian twist'],
    upperback: ['Seated cable row', 'Chest-supported dumbbell row', 'Face pull', 'Dumbbell shrug', 'Machine row'],
    lats: ['Lat pulldown', 'Single-arm dumbbell row', 'Neutral-grip pulldown', 'Straight-arm cable pulldown', 'Assisted pull-up machine'],
    lowerback: ['Back extension', 'Romanian deadlift', 'Bird dog', 'Cable pull-through', 'Superman hold'],
    glutes: ['Barbell hip thrust', 'Bulgarian split squat', 'Hip abduction machine', 'Cable kickback', 'Glute bridge'],
    quads: ['Barbell back squat', 'Leg press', 'Hack squat', 'Leg extension', 'Goblet squat'],
    hamstrings: ['Romanian deadlift', 'Lying leg curl', 'Seated leg curl', 'Dumbbell Romanian deadlift', 'Single-leg Romanian deadlift'],
    calves: ['Standing calf raise machine', 'Seated calf raise', 'Leg press calf raise', 'Single-leg dumbbell calf raise', 'Tibialis raise']
  };

  // Sessions: slots [muscle, 'c'|'i'|'any', optional?]
  K.SESSIONS = {
    A: { name: 'Chest + Triceps', primary: ['chest'], slots: [['chest', 'c'], ['chest', 'c'], ['chest', 'i'], ['triceps', 'i'], ['triceps', 'i', 1]] },
    B: { name: 'Back + Biceps', primary: ['lats', 'upperback'], slots: [['lats', 'c'], ['upperback', 'c'], ['lats', 'any'], ['biceps', 'i'], ['lowerback', 'i', 1]] },
    C: { name: 'Legs + Abs', primary: ['quads', 'hamstrings', 'glutes'], slots: [['quads', 'c'], ['hamstrings', 'any'], ['glutes', 'c'], ['abs', 'i'], ['calves', 'i', 1]] },
    D: { name: 'Shoulders + light chest & back', primary: ['shoulders'], slots: [['shoulders', 'c'], ['shoulders', 'i'], ['chest', 'c'], ['upperback', 'i'], ['shoulders', 'i', 1]] },
    E: { name: 'Arms + Abs (light)', primary: ['biceps', 'triceps'], slots: [['biceps', 'i'], ['triceps', 'i'], ['forearms', 'i'], ['obliques', 'i'], ['abs', 'i', 1]] }
  };
  K.ORDER = ['A', 'B', 'C', 'D', 'E'];

  // Activities with METs Low / Moderate / High (Compendium of Physical Activities 2024)
  K.ACTS = [
    ['badminton', 'Badminton', [4.5, 5.5, 7.0]], ['cricket', 'Cricket', [3.5, 4.8, 6.0]],
    ['trekking', 'Trekking', [5.3, 6.0, 7.8]], ['running', 'Running', [7.0, 9.0, 11.0]],
    ['swimming', 'Swimming', [5.8, 8.3, 10.0]], ['walking', 'Walking', [3.0, 3.5, 4.3]],
    ['cycling', 'Cycling', [4.0, 6.8, 8.0]], ['football', 'Football', [7.0, 8.0, 10.0]],
    ['pickleball', 'Pickleball', [4.1, 5.0, 6.0]], ['tennis', 'Tennis', [5.0, 7.3, 8.0]],
    ['tabletennis', 'Table tennis', [3.0, 4.0, 5.0]], ['yoga', 'Yoga', [2.5, 3.0, 4.0]],
    ['dance', 'Dance', [4.5, 5.5, 7.3]], ['dayout', 'Day out', [2.5, 3.0, 3.5]]
  ];

  // ICMR-NIN 2020 RDA (adult, moderate activity); sodium is an upper limit (WHO / ICMR 5 g salt)
  K.MICRO = [
    ['fe', 'Iron', 'mg', { M: 19, F: 29 }], ['ca', 'Calcium', 'mg', { M: 1000, F: 1000 }],
    ['vd', 'Vitamin D', 'µg', { M: 15, F: 15 }], ['b12', 'Vitamin B12', 'µg', { M: 2.5, F: 2.5 }],
    ['na', 'Sodium', 'mg', { M: 2000, F: 2000 }, 'limit']
  ];
  K.SLOTS = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];
  K.STEPS = 7000;
})(window.K);
