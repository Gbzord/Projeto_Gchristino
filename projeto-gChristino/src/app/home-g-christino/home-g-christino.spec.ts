import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeGChristinoComponent } from './home-g-christino.component';

describe('HomeGChristino', () => {
  let component: HomeGChristinoComponent;
  let fixture: ComponentFixture<HomeGChristinoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeGChristinoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeGChristinoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
