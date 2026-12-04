import { getCollection } from 'astro:content';
import { STAGES } from '../content.config';
import { plain } from '../lib/tags';

export async function GET() {
  const projects = await getCollection('projects');
  const pm = Object.fromEntries(projects.map((p) => [p.id, p.data]));
  const arts = await getCollection('articles');
  // stages each project has published coverage for
  const covered: Record<string, string[]> = {};
  for (const a of arts) (covered[a.data.project] ||= []).push(STAGES[a.data.stage as 1].label);
  const items = [
    ...projects.map((p) => ({
      kind: 'Project',
      url: `/projects/${p.id}/`,
      title: p.data.name,
      desc: p.data.summary,
      project: p.data.name,
      aka: p.data.formerName ?? '',
      type: p.data.type,
      region: p.data.region,
      area: p.data.area,
      district: p.data.district,
      developer: p.data.developer,
      status: p.data.status,
      stage: '',
      stages: covered[p.id] ?? [],
      preview: p.data.previewDate,
      date: p.data.updated.toISOString().slice(0, 10),
      text: plain(p.body ?? '').slice(0, 1500),
    })),
    ...arts.map((a) => {
      const d = pm[a.data.project];
      return {
        kind: 'Article',
        url: `/articles/${a.id}/`,
        title: a.data.title,
        desc: a.data.description,
        project: d.name,
        aka: d.formerName ?? '',
        type: d.type,
        region: d.region,
        area: d.area,
        district: d.district,
        developer: d.developer,
        status: d.status,
        stage: STAGES[a.data.stage as 1].label,
        stages: [STAGES[a.data.stage as 1].label],
        preview: d.previewDate,
        date: a.data.date.toISOString().slice(0, 10),
        text: plain(a.body ?? '').slice(0, 4000),
      };
    }),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
