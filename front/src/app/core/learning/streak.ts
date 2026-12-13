import { Streak } from '../models';

// La streak : les jours de lecture consécutifs, sur des jours AAAA-MM-JJ en
// heure locale. Spec : `journee-et-streak`.

/** La veille d'un jour. Le calcul en UTC évite les décalages de l'heure d'été. */
function previousDay(day: string): string {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, date - 1)).toISOString().slice(0, 10);
}

/** La streak après un bilan enregistré ce jour : inchangée le même jour, +1 le lendemain, 1 sinon. */
export function streakAfterReading(streak: Streak, today: string): Streak {
  if (streak.lastReadingDay === today) {
    return streak;
  }
  const current = streak.lastReadingDay === previousDay(today) ? streak.current + 1 : 1;
  return { current, lastReadingDay: today };
}

/** La streak à afficher : celle de la progression si le dernier jour est aujourd'hui ou la veille, 0 sinon. */
export function currentStreak(streak: Streak, today: string): number {
  const alive = streak.lastReadingDay === today || streak.lastReadingDay === previousDay(today);
  return alive ? streak.current : 0;
}

/** Un bilan enregistré aujourd'hui validerait la journée : aucun n'y a encore été enregistré. */
export function validatesDay(streak: Streak, today: string): boolean {
  return streak.lastReadingDay !== today;
}

/** « 1 jour d'affilée », « N jours d'affilée ». */
export function daysInARow(count: number): string {
  return `${count} ${count === 1 ? 'jour' : 'jours'} d'affilée`;
}
