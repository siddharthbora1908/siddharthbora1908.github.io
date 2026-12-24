export const PROFILE = {
  name: 'Siddharth Singh Bora',
  fullName: 'Siddharth Singh Bora',
  monogram: 'SB10',
  age: 19,
  hometown: 'Khatima, Uttarakhand',
  school: 'Saraf Public School, Khatima',
  university: 'Lovely Professional University (LPU)',
  degree: 'BTech CSE · 1st Year (2026–2030)',
  sectionCode: 'K4P26BH',
  email: 'siddharthbora00@gmail.com',
  portraits: {
    suitUrl: `${import.meta.env.BASE_URL}siddharth-suit.jpg`,
    jerseyUrl: `${import.meta.env.BASE_URL}siddharth-jersey.jpg`,
    suitLabel: 'EXECUTIVE MODE // COAT & PANT',
    jerseyLabel: 'MATCHDAY #10 // ARGENTINA 2022',
  },
  football: {
    number: '10',
    position: 'Striker',
    squad: 'School & College Squads',
    title: 'City Champion',
    idol: 'Lionel Messi',
    club: 'FC Barcelona',
    motto: 'Play with vision. Lead the press. Never stop creating.',
  },
  rotatingRoles: [
    'BTech CSE 1st-Year · Sec K4P26BH',
    'City Champion · Striker #10',
    'Semester 1 Class Representative (CR)',
    'NCC "A" Certificate · Alpha Grade',
    'Born Leader & HTML/CSS/JS/Python Builder',
  ],
  bioLead:
    'I am a 19-year-old BTech CSE freshman (Section K4P26BH) at LPU from Khatima, Uttarakhand — building web & AI projects with the same vision, discipline, and composure I bring as a Striker on the football pitch.',
  bioSecondary:
    'Backed by an NCC "A" Certificate (Alpha Grade), Semester 1 Class Representative (CR) leadership, and years of organizing school sports and events, I thrive at bringing diverse people together toward one clear goal — inspired by Lionel Messi and FC Barcelona.',
} as const;
