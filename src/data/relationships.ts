// src/data/relationships.ts
import { RelationshipGraphData } from './types';

export const relationshipData: RelationshipGraphData = {
  nodes: [
    // Core Focus / Skills (Group 1)
    { id: 'node-cpp', label: 'C++', type: 'skill', group: 1, importance: 1.2 },
    { id: 'node-dsa', label: 'Algorithms & DSA', type: 'skill', group: 1, importance: 1.4 },
    { id: 'node-python', label: 'Python', type: 'skill', group: 1, importance: 1.2 },
    { id: 'node-react', label: 'React / TypeScript', type: 'skill', group: 1, importance: 1.1 },
    { id: 'node-supabase', label: 'PostgreSQL / Supabase', type: 'skill', group: 1, importance: 1.0 },
    { id: 'node-rag', label: 'Vector RAG & AI', type: 'skill', group: 1, importance: 1.1 },

    // Projects (Group 2)
    { id: 'node-kce-bus', label: 'KCE Smart Bus Platform', type: 'project', group: 2, importance: 1.5 },
    { id: 'node-edupulse', label: 'EduPulse AI Mentor', type: 'project', group: 2, importance: 1.3 },
    { id: 'node-road-memory', label: 'Road Memory AI', type: 'project', group: 2, importance: 1.2 },

    // Hackathons & Competitions (Group 3)
    { id: 'node-nit-trichy', label: 'NIT Trichy Ideathon', type: 'hackathon', group: 3, importance: 1.3 },
    { id: 'node-iit-madras', label: 'IIT Madras Hackathon', type: 'hackathon', group: 3, importance: 1.2 },

    // Coding Platforms (Group 4)
    { id: 'node-leetcode', label: 'LeetCode (200+)', type: 'platform', group: 4, importance: 1.1 },
    { id: 'node-codechef', label: 'CodeChef (1530)', type: 'platform', group: 4, importance: 1.1 },
    { id: 'node-codeforces', label: 'Codeforces', type: 'platform', group: 4, importance: 1.0 },
  ],
  edges: [
    // Skills to Projects
    { source: 'node-react', target: 'node-kce-bus', relationship: 'built_with', weight: 2 },
    { source: 'node-supabase', target: 'node-kce-bus', relationship: 'built_with', weight: 2 },
    { source: 'node-python', target: 'node-edupulse', relationship: 'built_with', weight: 2 },
    { source: 'node-rag', target: 'node-edupulse', relationship: 'built_with', weight: 2 },
    { source: 'node-python', target: 'node-road-memory', relationship: 'built_with', weight: 2 },

    // Projects to Hackathons
    { source: 'node-edupulse', target: 'node-nit-trichy', relationship: 'competed_at', weight: 3 },
    { source: 'node-road-memory', target: 'node-iit-madras', relationship: 'competed_at', weight: 3 },

    // Skills to Coding Platforms
    { source: 'node-cpp', target: 'node-leetcode', relationship: 'practiced_on', weight: 2 },
    { source: 'node-cpp', target: 'node-codechef', relationship: 'practiced_on', weight: 2 },
    { source: 'node-cpp', target: 'node-codeforces', relationship: 'practiced_on', weight: 1.5 },
    { source: 'node-dsa', target: 'node-leetcode', relationship: 'practiced_on', weight: 2 },
    { source: 'node-dsa', target: 'node-codechef', relationship: 'practiced_on', weight: 2 },

    // Cross-links
    { source: 'node-dsa', target: 'node-kce-bus', relationship: 'built_with', weight: 1 },
    { source: 'node-dsa', target: 'node-rag', relationship: 'built_with', weight: 1 },
  ],
};
