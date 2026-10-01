// src/data/open-source.ts
import { OpenSourceContribution } from './types';

export const openSourceContributions: OpenSourceContribution[] = [
  {
    id: 'notepad-plus-plus-pr-18161',
    project: 'Notepad++',
    repository: 'notepad-plus-plus / notepad-plus-plus',
    repositoryUrl: 'https://github.com/notepad-plus-plus/notepad-plus-plus',
    prNumber: '#18161',
    prUrl: 'https://github.com/notepad-plus-plus/notepad-plus-plus/pull/18161',
    title: 'Tamil UI Native Localization',
    contribution: 'Authored and verified native Tamil linguistic localizations for Notepad++ menus, preferences, dialog strings, and core editing utilities.',
    impact: 'Accepted upstream into one of the world’s most widely deployed Windows text and source code editors, advancing native language software accessibility for millions of Tamil-speaking developers and users globally.',
    date: '2026',
    status: 'ACCEPTED',
    technologies: ['C++', 'XML', 'Localization', 'Git', 'Open Source'],
  },
];
