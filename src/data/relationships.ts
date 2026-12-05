// src/data/relationships.ts
import { RelationshipGraphData } from './types';

export const relationshipData: RelationshipGraphData = {
  nodes: [
    // Core Focus / Skills (Group 1)
    { id: 'node-cpp', label: 'C++', type: 'skill', group: 1, importance: 1.3 },
    { id: 'node-dsa', label: 'Algorithms & DSA', type: 'skill', group: 1, importance: 1.4 },
    { id: 'node-python', label: 'Python', type: 'skill', group: 1, importance: 1.2 },
    { id: 'node-react', label: 'React / TypeScript', type: 'skill', group: 1, importance: 1.1 },
    { id: 'node-supabase', label: 'PostgreSQL / Supabase', type: 'skill', group: 1, importance: 1.0 },
    { id: 'node-agentic-ai', label: 'Agentic AI & RAG', type: 'skill', group: 1, importance: 1.3 },

    // Projects (Group 2)
    { id: 'node-acpia', label: 'ACPIA (Kerala Police)', type: 'project', group: 2, importance: 1.5 },
    { id: 'node-ai-growth', label: 'AI Growth Platform (Winner)', type: 'project', group: 2, importance: 1.4 },
    { id: 'node-edupulse', label: 'EduPulse AI Mentor', type: 'project', group: 2, importance: 1.3 },
    { id: 'node-kce-bus', label: 'KCE Smart Bus Platform', type: 'project', group: 2, importance: 1.3 },

    // Hackathons & Major Achievements (Group 3)
    { id: 'node-kpr-winner', label: 'KPR Hackathon (WINNER)', type: 'hackathon', group: 3, importance: 1.5 },
    { id: 'node-hackp-cyberdome', label: 'Kerala Police Cyberdome', type: 'hackathon', group: 3, importance: 1.4 },
    { id: 'node-nit-trichy', label: 'NIT Trichy (Top 5 Education)', type: 'hackathon', group: 3, importance: 1.3 },

    // Practice Platforms & Open Source (Group 4)
    { id: 'node-codolio', label: 'Codolio (2,847 Solved)', type: 'platform', group: 4, importance: 1.4 },
    { id: 'node-leetcode', label: 'LeetCode (Contest Active)', type: 'platform', group: 4, importance: 1.1 },
    { id: 'node-codechef', label: 'CodeChef (1570 2★)', type: 'platform', group: 4, importance: 1.1 },
    { id: 'node-notepad-plus-plus', label: 'Notepad++ (PR #18161)', type: 'opensource', group: 4, importance: 1.2 },
  ],
  edges: [
    // Skills to Projects
    { source: 'node-agentic-ai', target: 'node-acpia', relationship: 'built_with', weight: 3 },
    { source: 'node-python', target: 'node-acpia', relationship: 'built_with', weight: 2 },
    { source: 'node-agentic-ai', target: 'node-ai-growth', relationship: 'built_with', weight: 2 },
    { source: 'node-python', target: 'node-ai-growth', relationship: 'built_with', weight: 2 },
    { source: 'node-python', target: 'node-edupulse', relationship: 'built_with', weight: 2 },
    { source: 'node-agentic-ai', target: 'node-edupulse', relationship: 'built_with', weight: 2 },
    { source: 'node-react', target: 'node-kce-bus', relationship: 'built_with', weight: 2 },
    { source: 'node-supabase', target: 'node-kce-bus', relationship: 'built_with', weight: 2 },

    // Projects to Major Achievements / Hackathons
    { source: 'node-acpia', target: 'node-hackp-cyberdome', relationship: 'competed_at', weight: 3 },
    { source: 'node-ai-growth', target: 'node-kpr-winner', relationship: 'competed_at', weight: 3 },
    { source: 'node-edupulse', target: 'node-nit-trichy', relationship: 'competed_at', weight: 3 },

    // Open Source Contribution
    { source: 'node-cpp', target: 'node-notepad-plus-plus', relationship: 'contributed_to', weight: 2 },

    // Skills to Practice Platforms (Codolio Sync)
    { source: 'node-dsa', target: 'node-codolio', relationship: 'practiced_on', weight: 3 },
    { source: 'node-cpp', target: 'node-codechef', relationship: 'practiced_on', weight: 2 },
    { source: 'node-cpp', target: 'node-leetcode', relationship: 'practiced_on', weight: 2 },
  ],
};
