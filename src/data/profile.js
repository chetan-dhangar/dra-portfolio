// Edit everything about you here. Components read from this file only.
// Images: drop files in /public/images and set the path (e.g. '/images/me.jpg').
// Any image left as null renders an animated gradient placeholder.

export const profile = {
  firstName: 'Aishwarya',
  lastName: 'Dolas',
  initials: 'AD',
  roles: ['BAMS doctor', 'Postgraduate scholar', 'Wellness storyteller', 'Lifelong learner'],
  location: 'Navi Mumbai, India',
  photo: '/images/profile.jpeg',
  tagline: 'Ayurvedic doctor sharing everyday wisdom on food, herbs, and healthy living.',
  bio: 'I am a BAMS doctor who believes good health starts in the kitchen. I completed my BAMS at SIOS Hospital and am now pursuing my MD at YTM College, Navi Mumbai, while treating patients in hospital practice. I write and make reels about Ayurvedic foods and medicines so that classical knowledge is simple to understand and safe to use.',
  email: 'dummyemail@example.com',
  availability: 'Available for consultations and wellness talks.',
}

export const socials = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/aishwaryadolas_02/' },
  { id: 'linkedin', label: 'LinkedIn', href: '' },
  { id: 'x', label: 'X', href: '' },
]

export const stats = [
  { value: 3, suffix: '+', label: 'Years in clinical practice' },
  { value: 2, suffix: 'k', label: 'Patients consulted' },
  { value: 50, suffix: '+', label: 'Wellness reels published' },
]

export const hobbies = [
    { emoji: '✈️', title: 'Travel', text: 'Learning local food traditions.', span: 'col-span-2 row-span-2' },
  { emoji: '🧘', title: 'Yoga', text: 'Morning practice before the first patient.', span: 'col-span-1' },
  { emoji: '🌿', title: 'Herb garden', text: 'Tulsi, mint, and aloe on the balcony.', span: 'col-span-1' },
  { emoji: '🎬', title: 'Reels', text: 'Ayurveda tips in 60 seconds.', span: 'col-span-1' },
  { emoji: '📚', title: 'Classical texts', text: 'Charaka and Sushruta, one verse at a time.', span: 'col-span-1' },
  { emoji: '🍲', title: 'Healthy cooking', text: 'Turning classical recipes into weeknight meals.', span: 'col-span-2 sm:col-span-4' },
]

export const skills = [
  'Kayachikitsa', 'Panchakarma', 'Nadi Pariksha', 'Prakriti analysis', 'Dravyaguna', 'Rasayana',
  'Diet and lifestyle counselling', 'Dinacharya', 'Ritucharya', 'Herbal formulations', 'Yoga therapy',
  'Patient education', 'Clinical documentation', 'Health camps', 'Research writing', 'Public speaking',
]

// Replace the hospital names and dates below with your real details.
export const experience = [
  {
    company: 'YMT, Navi Mumbai',
    role: 'Ayurvedic physician (BAMS)',
    period: '2023 - Present',
    summary: 'Consulting patients in the OPD and supporting inpatient care with Ayurvedic treatment plans.',
    highlights: [
      'Create personalised diet and lifestyle plans based on Prakriti',
      'Assist with Panchakarma procedures and follow-up care',
    ],
    tags: ['Kayachikitsa', 'Panchakarma', 'Diet counselling'],
  },
  {
    company: 'Community health camps',
    role: 'Volunteer doctor',
    period: '2022 - Present',
    summary: 'Running free check-up and awareness camps in nearby villages and housing societies.',
    highlights: ['Talks on seasonal routines and healthy eating', 'Screening and referral for common conditions'],
    tags: ['Public health', 'Patient education'],
  },
  {
    company: 'SIOn Hospital',
    role: 'Rotatory intern',
    period: '2022 - 2023',
    summary: 'Completed rotations across Ayurveda and modern medicine departments.',
    highlights: ['Hands-on OPD, IPD, and casualty experience'],
    tags: ['Clinical rotations', 'Panchakarma'],
  },
]

export const education = [
  {
    school: 'YTM College, Navi Mumbai',
    degree: 'MD (Ayurveda), in progress',
    period: '2024 - Present',
    detail: 'Postgraduate study combining classical Ayurveda with clinical research.',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    school: 'SION Hospital',
    degree: 'Bachelor of Ayurvedic Medicine and Surgery (BAMS)',
    period: '2017 - 2023',
    detail: 'Five and a half years of study and internship covering classical texts, herbs, and clinical practice.',
    color: 'from-amber-500 to-lime-500',
  },
  {
    school: 'Your Junior College',
    degree: 'Higher secondary, Science (PCB)',
    period: '2015 - 2017',
    detail: 'Physics, chemistry, and biology. Where the interest in medicine began.',
    color: 'from-sky-500 to-cyan-400',
  },
]

export const workImages = [
  { src: null, title: 'In the clinic', caption: 'Morning OPD consultations', gradient: 'from-emerald-400 to-teal-700' },
  { src: null, title: 'Herbal pharmacy', caption: 'Learning to identify classical herbs', gradient: 'from-lime-400 to-green-700' },
  { src: null, title: 'Health camp', caption: 'Free check-ups for the community', gradient: 'from-amber-300 to-orange-600' },
  { src: null, title: 'Panchakarma', caption: 'Preparing for Abhyanga therapy', gradient: 'from-yellow-400 to-amber-700' },
  { src: null, title: 'MD lectures', caption: 'Case presentations at YTM College', gradient: 'from-sky-400 to-indigo-700' },
  { src: null, title: 'Filming a reel', caption: 'Behind the scenes of a recipe video', gradient: 'from-rose-400 to-fuchsia-700' },
]