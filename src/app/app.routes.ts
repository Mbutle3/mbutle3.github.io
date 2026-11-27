import { Routes } from '@angular/router';
import { navigation } from '../config/navigation';
import { Shell } from './layouts/shell/shell';
import { projectPageDescription, projectPageTitle } from './features/projects/project-route';

function page(path: string) {
  const item = navigation.find((entry) => entry.path === path);
  if (!item) throw new Error(`Missing navigation entry for ${path}`);
  return item;
}

const home = page('/');
const about = page('/about');
const projects = page('/projects');
const lab = page('/lab');
const blog = page('/blog');
const notes = page('/notes');
const resume = page('/resume');
const contact = page('/contact');

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home-page').then((m) => m.HomePage),
        title: home.title,
        data: { description: home.description },
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about-page').then((m) => m.AboutPage),
        title: about.title,
        data: { description: about.description },
      },
      {
        path: 'projects',
        loadComponent: () => import('./features/projects/projects-page').then((m) => m.ProjectsPage),
        title: projects.title,
        data: { description: projects.description },
      },
      {
        path: 'projects/:slug',
        loadComponent: () => import('./features/projects/project-page').then((m) => m.ProjectPage),
        title: projectPageTitle,
        resolve: { description: projectPageDescription },
      },
      {
        path: 'lab',
        loadComponent: () => import('./features/lab/lab-page').then((m) => m.LabPage),
        title: lab.title,
        data: { description: lab.description },
      },
      {
        path: 'blog',
        loadComponent: () => import('./features/blog/blog-page').then((m) => m.BlogPage),
        title: blog.title,
        data: { description: blog.description },
      },
      {
        path: 'notes',
        loadComponent: () => import('./features/notes/notes-page').then((m) => m.NotesPage),
        title: notes.title,
        data: { description: notes.description },
      },
      {
        path: 'resume',
        loadComponent: () => import('./features/resume/resume-page').then((m) => m.ResumePage),
        title: resume.title,
        data: { description: resume.description },
      },
      {
        path: 'contact',
        loadComponent: () => import('./features/contact/contact-page').then((m) => m.ContactPage),
        title: contact.title,
        data: { description: contact.description },
      },
      {
        path: '**',
        loadComponent: () => import('./features/not-found/not-found-page').then((m) => m.NotFoundPage),
        title: 'Page not found',
        data: { description: 'The requested page is not on this site.' },
      },
    ],
  },
];
