export interface KagglePlacementRecord {
  sl_no: number;
  gender: string;
  ssc_p: number; // 10th percentage
  ssc_b: string; // 10th board
  hsc_p: number; // 12th percentage
  hsc_b: string; // 12th board
  hsc_s: string; // 12th specialization
  degree_p: number; // Undergrad degree percentage
  degree_t: string; // Undergrad degree type
  workex: string; // Work Experience (Yes/No)
  etest_p: number; // Employability test percentage
  specialisation: string; // MBA Specialization
  mba_p: number; // MBA percentage
  status: 'Placed' | 'Not Placed';
  salary: number;
}

export const KAGGLE_PLACEMENT_DATASET: KagglePlacementRecord[] = [
  { sl_no: 1, gender: 'M', ssc_p: 67.00, ssc_b: 'Others', hsc_p: 91.00, hsc_b: 'Others', hsc_s: 'Commerce', degree_p: 58.00, degree_t: 'Sci&Tech', workex: 'No', etest_p: 55.0, specialisation: 'Mkt&HR', mba_p: 58.80, status: 'Placed', salary: 270000 },
  { sl_no: 2, gender: 'M', ssc_p: 79.33, ssc_b: 'Central', hsc_p: 78.33, hsc_b: 'Others', hsc_s: 'Science', degree_p: 77.48, degree_t: 'Sci&Tech', workex: 'Yes', etest_p: 86.5, specialisation: 'Mkt&Fin', mba_p: 66.28, status: 'Placed', salary: 200000 },
  { sl_no: 3, gender: 'M', ssc_p: 65.00, ssc_b: 'Central', hsc_p: 68.00, hsc_b: 'Central', hsc_s: 'Arts', degree_p: 64.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 75.0, specialisation: 'Mkt&Fin', mba_p: 57.80, status: 'Placed', salary: 250000 },
  { sl_no: 4, gender: 'M', ssc_p: 56.00, ssc_b: 'Central', hsc_p: 52.00, hsc_b: 'Central', hsc_s: 'Science', degree_p: 52.00, degree_t: 'Sci&Tech', workex: 'No', etest_p: 66.0, specialisation: 'Mkt&HR', mba_p: 59.43, status: 'Not Placed', salary: 0 },
  { sl_no: 5, gender: 'M', ssc_p: 85.80, ssc_b: 'Central', hsc_p: 73.60, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 73.30, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 96.8, specialisation: 'Mkt&Fin', mba_p: 55.50, status: 'Placed', salary: 425000 },
  { sl_no: 6, gender: 'M', ssc_p: 55.00, ssc_b: 'Others', hsc_p: 49.80, hsc_b: 'Others', hsc_s: 'Science', degree_p: 67.25, degree_t: 'Sci&Tech', workex: 'Yes', etest_p: 55.0, specialisation: 'Mkt&Fin', mba_p: 51.58, status: 'Not Placed', salary: 0 },
  { sl_no: 7, gender: 'F', ssc_p: 86.00, ssc_b: 'Others', hsc_p: 66.00, hsc_b: 'Others', hsc_s: 'Commerce', degree_p: 64.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 60.0, specialisation: 'Mkt&Fin', mba_p: 53.29, status: 'Not Placed', salary: 0 },
  { sl_no: 8, gender: 'M', ssc_p: 82.00, ssc_b: 'Central', hsc_p: 64.00, hsc_b: 'Central', hsc_s: 'Science', degree_p: 66.00, degree_t: 'Sci&Tech', workex: 'Yes', etest_p: 67.0, specialisation: 'Mkt&Fin', mba_p: 62.14, status: 'Placed', salary: 252000 },
  { sl_no: 9, gender: 'M', ssc_p: 73.00, ssc_b: 'Central', hsc_p: 79.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 72.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 91.3, specialisation: 'Mkt&Fin', mba_p: 61.29, status: 'Placed', salary: 231000 },
  { sl_no: 10, gender: 'M', ssc_p: 58.00, ssc_b: 'Central', hsc_p: 70.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 61.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 54.0, specialisation: 'Mkt&Fin', mba_p: 52.21, status: 'Not Placed', salary: 0 },
  { sl_no: 11, gender: 'M', ssc_p: 58.00, ssc_b: 'Central', hsc_p: 61.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 60.00, degree_t: 'Comm&Mgmt', workex: 'Yes', etest_p: 62.0, specialisation: 'Mkt&HR', mba_p: 60.85, status: 'Placed', salary: 260000 },
  { sl_no: 12, gender: 'M', ssc_p: 69.60, ssc_b: 'Central', hsc_p: 68.40, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 70.90, degree_t: 'Comm&Mgmt', workex: 'Yes', etest_p: 78.0, specialisation: 'Mkt&HR', mba_p: 63.62, status: 'Placed', salary: 250000 },
  { sl_no: 13, gender: 'F', ssc_p: 47.00, ssc_b: 'Central', hsc_p: 55.00, hsc_b: 'Others', hsc_s: 'Science', degree_p: 65.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 62.0, specialisation: 'Mkt&HR', mba_p: 65.04, status: 'Not Placed', salary: 0 },
  { sl_no: 14, gender: 'F', ssc_p: 77.00, ssc_b: 'Central', hsc_p: 87.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 59.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 68.0, specialisation: 'Mkt&Fin', mba_p: 68.63, status: 'Placed', salary: 218000 },
  { sl_no: 15, gender: 'M', ssc_p: 62.00, ssc_b: 'Central', hsc_p: 47.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 50.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 76.0, specialisation: 'Mkt&HR', mba_p: 54.96, status: 'Not Placed', salary: 0 },
  { sl_no: 16, gender: 'F', ssc_p: 65.00, ssc_b: 'Central', hsc_p: 75.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 69.00, degree_t: 'Comm&Mgmt', workex: 'Yes', etest_p: 72.0, specialisation: 'Mkt&Fin', mba_p: 64.66, status: 'Placed', salary: 200000 },
  { sl_no: 17, gender: 'M', ssc_p: 63.00, ssc_b: 'Central', hsc_p: 66.20, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 65.60, degree_t: 'Comm&Mgmt', workex: 'Yes', etest_p: 60.0, specialisation: 'Mkt&Fin', mba_p: 62.54, status: 'Placed', salary: 240000 },
  { sl_no: 18, gender: 'F', ssc_p: 55.00, ssc_b: 'Central', hsc_p: 67.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 64.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 60.0, specialisation: 'Mkt&Fin', mba_p: 67.28, status: 'Not Placed', salary: 0 },
  { sl_no: 19, gender: 'F', ssc_p: 63.00, ssc_b: 'Central', hsc_p: 66.00, hsc_b: 'Central', hsc_s: 'Commerce', degree_p: 64.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 68.0, specialisation: 'Mkt&HR', mba_p: 64.08, status: 'Not Placed', salary: 0 },
  { sl_no: 20, gender: 'M', ssc_p: 60.00, ssc_b: 'Others', hsc_p: 67.00, hsc_b: 'Others', hsc_s: 'Arts', degree_p: 70.00, degree_t: 'Comm&Mgmt', workex: 'Yes', etest_p: 50.0, specialisation: 'Mkt&Fin', mba_p: 77.89, status: 'Placed', salary: 236000 },
  { sl_no: 21, gender: 'M', ssc_p: 62.00, ssc_b: 'Others', hsc_p: 65.00, hsc_b: 'Others', hsc_s: 'Commerce', degree_p: 66.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 86.0, specialisation: 'Mkt&Fin', mba_p: 56.70, status: 'Placed', salary: 265000 },
  { sl_no: 22, gender: 'F', ssc_p: 79.00, ssc_b: 'Others', hsc_p: 76.00, hsc_b: 'Others', hsc_s: 'Commerce', degree_p: 85.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 95.0, specialisation: 'Mkt&Fin', mba_p: 69.06, status: 'Placed', salary: 393000 },
  { sl_no: 23, gender: 'F', ssc_p: 69.60, ssc_b: 'Central', hsc_p: 60.80, hsc_b: 'Others', hsc_s: 'Commerce', degree_p: 77.00, degree_t: 'Comm&Mgmt', workex: 'No', etest_p: 55.0, specialisation: 'Mkt&HR', mba_p: 62.35, status: 'Placed', salary: 360000 },
  { sl_no: 24, gender: 'F', ssc_p: 77.40, ssc_b: 'Others', hsc_p: 60.00, hsc_b: 'Others', hsc_s: 'Science', degree_p: 64.74, degree_t: 'Sci&Tech', workex: 'Yes', etest_p: 92.0, specialisation: 'Mkt&Fin', mba_p: 63.62, status: 'Placed', salary: 300000 },
  { sl_no: 25, gender: 'M', ssc_p: 76.50, ssc_b: 'Others', hsc_p: 97.70, hsc_b: 'Others', hsc_s: 'Science', degree_p: 78.86, degree_t: 'Sci&Tech', workex: 'No', etest_p: 97.4, specialisation: 'Mkt&Fin', mba_p: 74.01, status: 'Placed', salary: 360000 }
];
