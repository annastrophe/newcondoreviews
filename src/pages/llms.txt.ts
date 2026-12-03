import { getCollection } from 'astro:content';
import { SITE } from '../config';
import { STAGES } from '../content.config';

export async function GET() {
  const projects = (await getCollection('projects')).sort((a, b) => +a.data.sortDate - +b.data.sortDate);
  const articles = await getCollection('articles');
  let out = `# ${SITE.name}\n\n> ${SITE.description}\n\nEach project is covered in four stages: ${Object.values(STAGES).map((s) => s.label).join(', ')}.\n\n## Projects\n\n`;
  for (const p of projects) {
    const d = p.data;
    out += `### ${d.name}\n- ${d.type}, ${d.address}, ${d.district} ${d.area} (${d.region})\n- Developer: ${d.developer}\n- Homes: ${d.units}; tenure: ${d.tenure}\n- Land: ${d.landPrice} (${d.landRate} psf ppr), tender closed ${d.landDate}\n- Preview: ${d.previewDate}${d.bookingDate ? `; booking: ${d.bookingDate}` : ''}\n- Page: ${SITE.url}/projects/${p.id}/\n`;
    for (const a of articles.filter((x) => x.data.project === p.id).sort((x, y) => x.data.stage - y.data.stage)) {
      out += `  - [${a.data.title}](${SITE.url}/articles/${a.id}/): ${a.data.description}\n`;
    }
    out += '\n';
  }
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
