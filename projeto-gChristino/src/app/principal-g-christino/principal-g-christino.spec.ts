import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrincipalGChristino } from './principal-g-christino.component';

describe('PrincipalGChristino', () => {
  let component: PrincipalGChristino;
  let fixture: ComponentFixture<PrincipalGChristino>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrincipalGChristino]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrincipalGChristino);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
