import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Avatar } from './avatar';

describe('Avatar', () => {
  let fixture: ComponentFixture<Avatar>;
  let host: HTMLElement;

  const show = (avatarId: number | null) => {
    fixture = TestBed.createComponent(Avatar);
    fixture.componentRef.setInput('avatarId', avatarId);
    fixture.detectChanges();
    host = fixture.nativeElement;
  };

  it('dessine l’image ronde de l’avatar, avec son nom en texte alternatif', () => {
    show(3);
    const image = host.querySelector('img')!;
    expect(image.getAttribute('src')).toBe('avatars/avatar_cat1.jpg');
    expect(image.alt).toBe('Chat 1');
    expect(host.querySelector('.empty')).toBeNull();
  });

  it('dessine un cercle vide, sans image, sans avatar', () => {
    show(null);
    expect(host.querySelector('.empty')).not.toBeNull();
    expect(host.querySelector('img')).toBeNull();
  });

  it('dessine un cercle vide pour un identifiant inconnu', () => {
    show(11);
    expect(host.querySelector('.empty')).not.toBeNull();
    expect(host.querySelector('img')).toBeNull();
  });
});
