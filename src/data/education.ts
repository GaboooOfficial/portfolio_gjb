export type Education = {
  years: string
  title: string
  school: string
  /** Optional school page — opens in a new tab */
  link?: string
  current?: boolean
}

// Newest first
export const education: Education[] = [
  {
    years: '2023 – 2027',
    title: 'Bachelor of Science in Information Technology',
    school: 'Divine Word College of Legazpi',
    link: 'https://www.facebook.com/dwclegazpisvd',
    current: true,
  },
  {
    years: '2021 – 2023',
    title: 'Diploma in Senior High School',
    school: 'Tabaco National High School',
    link: 'https://www.facebook.com/profile.php?id=100064154730624',
  },
  {
    years: '2017 – 2021',
    title: 'Diploma in Junior High School',
    school: 'Tabaco National High School',
    link: 'https://www.facebook.com/profile.php?id=100064154730624',
  },
  {
    years: '2011 – 2017',
    title: 'Diploma in Elementary Education',
    school: 'Tabaco Northwest Central School',
    link: 'https://www.facebook.com/tnwcs8',
  },
]
