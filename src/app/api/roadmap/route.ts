import { NextResponse } from 'next/server';
import Papa from 'papaparse';
import content from '@/data/cms.json';
import staticRoadmap from '@/data/milestones.json';

type Milestone = {
  id: string;
  date: string;
  title: string;
  category: string;
  description: string;
  status: 'completed' | 'in-progress' | 'planned';
  tags: string[];
  order: number;
};

function getCsvUrl(): string {
  const fromEnv = process.env.ROADMAP_CSV_URL;
  const fromContent = content.roadmapCsvUrl;
  const candidate = (fromEnv || fromContent || '').trim();

  if (!/^https?:\/\//i.test(candidate) || candidate.includes('REPLACE_WITH')) {
    return '';
  }
  return candidate;
}

export async function GET() {
  const csvUrl = getCsvUrl();

  // No remote source configured: serve the maintained static roadmap.
  if (!csvUrl) {
    return NextResponse.json(staticRoadmap);
  }

  try {
    const res = await fetch(csvUrl, { redirect: 'follow', cache: 'no-store' });
    if (!res.ok) throw new Error(`CSV request failed with ${res.status}`);

    const csvText = await res.text();
    if (csvText.trim().startsWith('<')) {
      throw new Error('Received HTML instead of CSV');
    }

    const parseResult = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header: string) => header.trim().toLowerCase(),
    });

    const milestones: Milestone[] = (parseResult.data as Record<string, string>[])
      .filter((row) => row.id && row.title)
      .map((row) => ({
        id: String(row.id || ''),
        date: String(row.date || ''),
        title: String(row.title || ''),
        category: String(row.category || ''),
        description: String(row.description || ''),
        status: (row.status || 'planned') as Milestone['status'],
        tags: String(row.tags || '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        order: Number(row.order) || 0,
      }))
      .sort((a, b) => a.order - b.order);

    if (milestones.length === 0) {
      return NextResponse.json(staticRoadmap);
    }

    return NextResponse.json({ milestones });
  } catch (error) {
    console.error('Roadmap API error, serving static milestones:', error);
    return NextResponse.json(staticRoadmap);
  }
}
