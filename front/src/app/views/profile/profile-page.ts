import { Component, computed, inject } from '@angular/core';
import { AccountService } from '../../core/account.service';
import { AvatarService } from '../../core/avatar.service';
import { LearningLoopService } from '../../core/learning-loop.service';
import { levelSummary } from '../../core/learning/kanji-state';
import { daysInARow } from '../../core/learning/streak';
import { Avatar } from '../avatar/avatar';
import { AVATARS } from '../avatar/avatars';

/**
 * Le profil : l'avatar et le pseudo du compte, où en est la personne (niveau,
 * streak, kanji du palier), le choix de l'avatar et la déconnexion. Il lit la
 * boucle d'apprentissage. Spec : `profil`.
 */
@Component({
  selector: 'app-profile-page',
  imports: [Avatar],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage {
  protected readonly account = inject(AccountService);
  protected readonly avatar = inject(AvatarService);
  private readonly loop = inject(LearningLoopService);

  protected readonly avatars = AVATARS;

  /** Où en est la personne, ou `null` tant que la progression et le catalogue ne sont pas là. */
  protected readonly standing = computed(() => {
    const progress = this.loop.progress();
    const library = this.loop.library();
    if (!progress || !library) {
      return null;
    }
    const streak = this.loop.streak();
    return {
      level: progress.level === progress.startLevel ? `Niveau ${progress.level}` : `Niveau ${progress.level}, commencé au ${progress.startLevel}`,
      streak: streak > 0 ? daysInARow(streak) : null,
      summary: levelSummary(progress, library.catalogue),
    };
  });
}
