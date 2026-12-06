import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import nodemailer from 'nodemailer';

const ROOT = process.cwd();
const LIVE_STATS_PATH = path.join(ROOT, 'src', 'data', 'liveStats.json');
const LINKEDIN_DIR = path.join(ROOT, 'scripts', 'linkedin-export');
const CERTS_PATH = path.join(ROOT, 'src', 'data', 'certificates.ts');
const EXP_PATH = path.join(ROOT, 'src', 'data', 'experience.ts');

function getISTTimestamp() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium',
    hour12: true,
  }).format(new Date());
}

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCsvFile(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8').trim();
  if (!raw) return [];
  const lines = raw.split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  return lines.slice(1).map((line) => {
    const vals = parseCsvLine(line);
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = vals[idx] ?? '';
    });
    return row;
  });
}

async function fetchGitHubRepos() {
  const headers = { 'User-Agent': 'cibik-portfolio-sync-bot' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch('https://api.github.com/users/cibi-k/repos?sort=updated&per_page=100', {
    headers,
  });
  if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data)) return null;
  return data.map((r) => ({
    name: r.name,
    language: r.language,
    stars: r.stargazers_count,
    url: r.html_url,
    homepage: r.homepage || null,
  }));
}

async function fetchCodolioStats(prevCodolio) {
  try {
    const res = await fetch('https://codolio.com/profile/cibi-k', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) return prevCodolio;
    const html = await res.text();
    const solvedMatch = html.match(/"totalQuestions"\s*:\s*(\d+)/i) || html.match(/(\d{4})\s*Problems/i);
    const streakMatch = html.match(/"maxStreak"\s*:\s*(\d+)/i);
    return {
      ...prevCodolio,
      totalSolved: solvedMatch ? Math.max(prevCodolio.totalSolved, Number(solvedMatch[1])) : prevCodolio.totalSolved,
      maxStreak: streakMatch ? Math.max(prevCodolio.maxStreak, Number(streakMatch[1])) : prevCodolio.maxStreak,
    };
  } catch {
    return prevCodolio;
  }
}

function syncLinkedInCertifications(changes) {
  const certCsv = path.join(LINKEDIN_DIR, 'Certifications.csv');
  const rows = parseCsvFile(certCsv);
  if (rows.length === 0 || !fs.existsSync(CERTS_PATH)) return;

  let content = fs.readFileSync(CERTS_PATH, 'utf8');
  let added = 0;

  for (const row of rows) {
    const title = (row['name'] || row['title'] || '').trim();
    const authority = (row['authority'] || row['issuer'] || '').trim();
    const url = (row['url'] || '').trim();
    const combined = `${title} ${authority}`.toLowerCase();

    // Strictly skip AWS / Credly items
    if (!title || combined.includes('aws') || combined.includes('credly') || combined.includes('amazon web services')) {
      continue;
    }
    if (content.includes(title)) continue;

    const id = `li-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28)}`;
    const entry = `      {\n        id: '${id}',\n        title: '${title.replace(/'/g, "\\'")}',\n        category: 'LinkedIn Credential',\n        filterGroup: 'Core Tech & Academic',\n        dateOrScore: '${(row['started on'] || 'Verified').replace(/'/g, "\\'")}',\n        detail: 'Imported from LinkedIn Certifications (${authority.replace(/'/g, "\\'")}).',\n${url ? `        verifyUrl: '${url}',\n` : ''}      },`;

    // Append into first credential array cleanly if not present
    const marker = 'credentials: [';
    const pos = content.indexOf(marker);
    if (pos !== -1) {
      content = content.slice(0, pos + marker.length) + '\n' + entry + content.slice(pos + marker.length);
      added += 1;
    }
  }

  if (added > 0) {
    fs.writeFileSync(CERTS_PATH, content, 'utf8');
    changes.push(`LinkedIn Certifications merged: +${added} new certificate(s)`);
  }
}

function syncLinkedInPositions(changes) {
  const posCsv = path.join(LINKEDIN_DIR, 'Positions.csv');
  const rows = parseCsvFile(posCsv);
  if (rows.length === 0 || !fs.existsSync(EXP_PATH)) return;

  let content = fs.readFileSync(EXP_PATH, 'utf8');
  let added = 0;

  for (const row of rows) {
    const role = (row['title'] || '').trim();
    const company = (row['company name'] || '').trim();
    if (!role || !company) continue;
    if (content.includes(role) && content.includes(company)) continue;

    const id = `li-pos-${company.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24)}`;
    const period = `${row['started on'] || '2026'} – ${row['finished on'] || 'Present'}`;
    const entry = `  {\n    id: '${id}',\n    role: '${role.replace(/'/g, "\\'")}',\n    organization: '${company.replace(/'/g, "\\'")}',\n    brandKey: '${company.toLowerCase().replace(/'/g, "\\'")}',\n    employmentType: 'Experience',\n    category: 'Internships',\n    period: '${period.replace(/'/g, "\\'")}',\n    location: '${(row['location'] || 'India').replace(/'/g, "\\'")}',\n    summary: '${(row['description'] || `${role} at ${company}.`).replace(/'/g, "\\'")}',\n    bullets: ['Imported from LinkedIn Positions export.'],\n    stack: ['Software Engineering'],\n  },`;

    const marker = 'MERGED_EXPERIENCE_TIMELINE: TimelineExperienceItem[] = [';
    const pos = content.indexOf(marker);
    if (pos !== -1) {
      content = content.slice(0, pos + marker.length) + '\n' + entry + content.slice(pos + marker.length);
      added += 1;
    }
  }

  if (added > 0) {
    fs.writeFileSync(EXP_PATH, content, 'utf8');
    changes.push(`LinkedIn Positions merged: +${added} new role(s)`);
  }
}

async function sendSyncReportEmail(changes) {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '').trim();
  if (!smtpUser || !smtpPass) {
    console.log('SMTP_USER/SMTP_PASS not set — skipping email report.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const istTime = getISTTimestamp();
  const listHtml = changes.map((c) => `<li style="margin: 6px 0;">${c}</li>`).join('');

  await transporter.sendMail({
    from: `"cibik.dev Auto-Sync Bot" <${smtpUser}>`,
    to: 'kcibiofficial@gmail.com',
    subject: `[cibik.dev] Portfolio Auto-Sync Report (${changes.length} update${changes.length > 1 ? 's' : ''})`,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #F3F2FC; color: #14162B; border-radius: 16px;">
        <h2 style="margin: 0 0 8px; color: #5856D6;">Portfolio Auto-Sync Report</h2>
        <p style="margin: 0 0 16px; font-size: 13px; color: #4E5370;">Timestamp (IST): <strong>${istTime}</strong></p>
        <div style="background: #FFFFFF; padding: 18px; border-radius: 12px; border: 1px solid #E4DFD3;">
          <ul style="padding-left: 18px; margin: 0;">${listHtml}</ul>
        </div>
        <p style="margin-top: 16px; font-size: 12px; color: #4E5370;">Committed updates will trigger Vercel automatic production rebuild.</p>
      </div>
    `,
  });

  console.log('Sync report email sent to kcibiofficial@gmail.com');
}

async function main() {
  const prevStats = JSON.parse(fs.readFileSync(LIVE_STATS_PATH, 'utf8'));
  const changes = [];

  // 1. GitHub Sync
  try {
    const repos = await fetchGitHubRepos();
    if (repos && repos.length > 0) {
      if (repos.length !== prevStats.github.publicReposCount) {
        changes.push(
          `GitHub public repos: ${prevStats.github.publicReposCount} → ${repos.length}`
        );
      }
      prevStats.github.publicReposCount = repos.length;
      prevStats.github.repos = repos.slice(0, 12);
    }
  } catch (err) {
    console.warn('GitHub sync skipped:', err.message);
  }

  // 2. Codolio Sync
  const nextCodolio = await fetchCodolioStats(prevStats.codolio);
  if (nextCodolio.totalSolved !== prevStats.codolio.totalSolved) {
    changes.push(
      `Codolio solved problems: ${prevStats.codolio.totalSolved} → ${nextCodolio.totalSolved}`
    );
  }
  if (nextCodolio.maxStreak !== prevStats.codolio.maxStreak) {
    changes.push(
      `Codolio max streak: ${prevStats.codolio.maxStreak} → ${nextCodolio.maxStreak} days`
    );
  }
  prevStats.codolio = nextCodolio;

  // 3. LinkedIn CSV Export Sync & Re-extract LinkedIn/CodeChef/PDF Certificates
  syncLinkedInCertifications(changes);
  syncLinkedInPositions(changes);
  try {
    execSync('node scripts/extract-cert-titles.mjs', { stdio: 'inherit' });
  } catch (err) {
    console.warn('Certificate extraction warning:', err.message);
  }

  // 4. Persist liveStats.json
  prevStats.lastSyncedAt = new Date().toISOString();
  fs.writeFileSync(LIVE_STATS_PATH, JSON.stringify(prevStats, null, 2) + '\n', 'utf8');

  console.log('Auto-sync completed. Changes detected:', changes.length);
  if (changes.length > 0) {
    console.log(changes.join('\n'));
    await sendSyncReportEmail(changes);
  }
}

main().catch((err) => {
  console.error('Auto-sync failed:', err);
  process.exit(1);
});
