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
    title: 'Tamil UI Localization Contribution',
    contribution: 'Contributed native Tamil localization translations for Notepad++ interface strings via pull request #18161.',
    impact: 'Accepted upstream into the official Notepad++ repository, enhancing native language accessibility for Tamil-speaking users across dialogs and menus.',
    date: '2026',
    status: 'ACCEPTED',
    technologies: ['XML', 'Localization', 'Git', 'Open Source'],
  },
];
