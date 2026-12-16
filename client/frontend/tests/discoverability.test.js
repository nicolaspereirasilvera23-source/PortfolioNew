import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildDocuments, buildJsonLd } from '../scripts/generate-discoverability.js';
import { CONTACT, SITE_URL } from '../src/portfolio-content.js';
import { featuredProjects, projects } from '../src/projects.js';

test('genera todos los documentos públicos de descubribilidad', async () => {
  const { root, modules } = buildDocuments();
  assert.deepEqual(Object.keys(root).sort(), [
    'agents.md', 'humans.txt', 'llms-full.txt', 'llms.txt', 'robots.txt', 'sitemap.xml',
  ]);
  assert.deepEqual(Object.keys(modules).sort(), [
    'contact.md', 'experience.md', 'profile.md', 'projects.md', 'services.md', 'stack.md',
  ]);
  for (const [file, content] of Object.entries(root)) {
    const saved = await readFile(new URL(`../public/${file}`, import.meta.url), 'utf8');
    assert.equal(saved, `${content.trimEnd()}\n`, `${file} is generated from the source data`);
  }
  for (const [file, content] of Object.entries(modules)) {
    const saved = await readFile(new URL(`../public/ai/${file}`, import.meta.url), 'utf8');
    assert.equal(saved, `${content.trimEnd()}\n`, `${file} is generated from the source data`);
  }
});

test('discovery docs include every project and distinguish verified status without invented metrics', () => {
  const {root, modules} = buildDocuments();
  const full = root['llms-full.txt'];
  for (const project of projects) assert.ok(full.includes(project.name), project.name);
  for (const project of featuredProjects) assert.ok(modules['projects.md'].includes(`## ${project.name}`));
  assert.match(modules['projects.md'], /No hay métricas de resultado verificadas/);
  assert.doesNotMatch(modules['projects.md'], /5 horas|20 minutos|2 minutos/i);
  assert.match(modules['projects.md'], /hasta 16 cédulas por consulta/);
  assert.match(modules['projects.md'], /Proyecto propio/);
  assert.match(modules['projects.md'], /Colaboración.*Open source/);
});

test('crawler files link to the configured site and every documentation endpoint', () => {
  const {root, modules} = buildDocuments();
  const sitemap = root['sitemap.xml'];
  assert.match(root['robots.txt'], new RegExp(`Sitemap: ${SITE_URL.replaceAll('.', '\\.')}/sitemap\\.xml`));
  for (const name of Object.keys(modules)) assert.ok(sitemap.includes(`${SITE_URL}/ai/${name}`));
  for (const name of ['llms.txt', 'llms-full.txt', 'agents.md', 'humans.txt']) assert.ok(sitemap.includes(`${SITE_URL}/${name}`));
  assert.match(root['llms.txt'], new RegExp(SITE_URL.replaceAll('.', '\\.')));
  assert.ok(root['llms.txt'].includes(CONTACT.email));
});

test('JSON-LD is parseable and describes the person, website, services and real projects', () => {
  const graph = JSON.parse(JSON.stringify(buildJsonLd()));
  const nodes = graph['@graph'];
  assert.equal(graph['@context'], 'https://schema.org');
  assert.ok(nodes.some(node => node['@type'] === 'Person' && node.name === 'Nicolás Pereira Silvera'));
  assert.ok(nodes.some(node => node['@type'] === 'WebSite' && node.url === `${SITE_URL}/`));
  assert.equal(nodes.filter(node => node['@type'] === 'Service').length, 4);
  assert.deepEqual(
    nodes.filter(node => node['@type'] === 'CreativeWork').map(node => node.name).sort(),
    projects.map(project => project.name).sort(),
  );
  assert.ok(!nodes.some(node => node['@type'] === 'Organization'));
  const personId = nodes.find(node => node['@type'] === 'Person')['@id'];
  assert.equal(nodes.find(node => node['@type'] === 'WebSite').publisher['@id'], personId);
  assert.ok(nodes.filter(node => node['@type'] === 'Service').every(node => node.provider['@id'] === personId));
  assert.ok(nodes.filter(node => node['@type'] === 'CreativeWork').every(node => node.creator['@id'] === personId));
  assert.ok(nodes.filter(node => node['@type'] === 'CreativeWork').every(node => documentAnchorExists(node['@id'])));
});

function documentAnchorExists(id) {
  const fragment = new URL(id).hash.slice(1);
  return fragment.startsWith('project-') && projects.some(project => `project-${project.index}` === fragment);
}
