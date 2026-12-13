import type { CareerProfile } from '@/types/learning'

/**
 * Starting profile typed by hand from the learner's CV. It contains only facts
 * stated in that CV and no contact details. The learner edits it on the CV page.
 */
export const initialProfile: CareerProfile = {
  headline: 'HR & Admin Executive',
  summary:
    'HR and administration professional with more than four years of experience in manufacturing and retail companies. Experienced in high-volume recruitment, timekeeping and payroll, social insurance, quarterly PIT reports and office administration.',
  experiences: [
    {
      id: 'seagull',
      company: 'Seagull',
      size: '80 employees',
      role: 'HR & Admin Executive',
      period: '10/2024 – 08/2026',
      duties: [
        'Managed records for 80 employees on Odoo',
        'Prepared monthly timekeeping, overtime and leave data, and checked it with Accounting',
        'Recruited for stores and the warehouse, from job ads to onboarding',
        'Declared social insurance changes on iBHXH TS24; registered dependents and prepared quarterly PIT reports',
        'Drafted labor contracts, annexes, decisions and announcements',
        'Managed documents, assets and office supplies; worked with the Social Insurance and Tax offices',
      ],
    },
    {
      id: 'ngan-son',
      company: 'Ngan Son',
      size: '350 employees',
      role: 'HR Executive',
      period: '07/2023 – 07/2024',
      duties: [
        'Handled timekeeping, leave, overtime and monthly payroll for 150 employees',
        'Declared social insurance on BKAV IVAN; managed labor contracts and employee files',
        'Answered employee questions about salary, benefits and policies',
        'Recruited office staff and production workers',
        'Coordinated training courses and reported the results',
      ],
    },
    {
      id: 'dreamtech',
      company: 'Dreamtech Vietnam',
      size: '10,000 employees',
      role: 'Recruitment & Training Executive',
      period: '10/2021 – 04/2023',
      duties: [
        'Recruited workers for two factories: 50 people a day on average, up to 200 a day at peak',
        'Handled the full process, from hiring request to same-day onboarding',
        'Found candidates through mobile recruitment, job fairs and vocational schools in other provinces',
        'Delivered orientation on company rules and culture',
        'Answered employee questions through the hotline and fanpage',
      ],
    },
  ],
  skills: ['High-volume recruitment', 'Timekeeping & payroll', 'Social insurance', 'Quarterly PIT reports', 'Labor contracts', 'Onboarding & orientation', 'Office administration'],
  software: ['Excel', 'MS Office', 'Odoo', 'iBHXH TS24', 'BKAV IVAN', 'Canva', 'AI tools'],
  achievements: ['Recruited up to 200 workers a day at peak for two factories', 'Completed hiring and onboarding on the same day'],
  education: "Bachelor's degree in Human Resource Management, Hanoi University of Industry (2016 – 2020), GPA 3.17/4.0",
  languages: ['Vietnamese (native)', 'Chinese (HSK 3)', 'English (elementary)'],
  targetRole: 'HR Executive / HR Generalist at an international company',
}
