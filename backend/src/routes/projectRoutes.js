import { Router } from 'express';

const router = Router();
const projects = [
  { id: 1, title: 'Madhu Bridal Henna', category: 'AI / Full-Stack Concept', description: 'AI-powered mehndi discovery with personalized recommendations, artist matching, and booking.' },
  { id: 2, title: 'Mind-Controlled Password System', category: 'Research Project', description: 'EEG-based BCI authentication research using machine learning.' },
  { id: 3, title: 'E-Commerce Website', category: 'Frontend Development', description: 'A user-friendly shopping website built with HTML, CSS, and JavaScript.' },
  { id: 4, title: 'Responsive Personal Portfolio', category: 'Internship Project', description: 'A responsive personal portfolio created with HTML, CSS, and JavaScript.' }
];
router.get('/', (_req, res) => res.json({ projects }));
export default router;
