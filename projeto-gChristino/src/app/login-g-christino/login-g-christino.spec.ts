import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginGChristino } from './login-g-christino.component';

describe('LoginGChristino', () => {
  let component: LoginGChristino;
  let fixture: ComponentFixture<LoginGChristino>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginGChristino]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginGChristino);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
