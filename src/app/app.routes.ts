import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Experiences } from './pages/experiences/experiences';
import { Scolaires } from './pages/scolaires/scolaires';
import { Skills } from './pages/skills/skills';


export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'about',
    component: About
  },
  {
    path: 'contact',
    component: Contact
  },
  {
    path: 'experiences',
    component: Experiences
  },
  {
    path: 'scolaires',
    component: Scolaires
  },
  {
   path: 'skills',
   component: Skills
  }
];
