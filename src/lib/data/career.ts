import type { CareerData, CareerEntry } from '../types.js';
import raw from './career.json';
import { sortCareerEntries } from '../utils/career.js';

/** 経歴データ（新しい順）。編集は career.json を直接行う */
export const careerEntries: CareerEntry[] = sortCareerEntries((raw as CareerData).entries);

/** トップページなどで抜粋表示する件数 */
export const recentCareerEntries = careerEntries.slice(0, 4);
