import test from 'node:test';
import assert from 'node:assert/strict';
import { featuredProjects, getProjectsByGroup, projects, secondaryProjects } from '../src/projects.js';

const byName = name => projects.find(project => project.name === name);
test('cada ficha tiene descripción, objetivo/contribución, stack y enlace válido', () => {
  assert.equal(projects.length, 9);
  for (const project of projects) {
    assert.ok(project.name && project.description && project.detail, project.name);
    assert.ok(Array.isArray(project.stack) && project.stack.length, project.name);
    assert.ok([project.url, project.repo].some(link => /^https:\/\//.test(link || '')), project.name);
    assert.ok(['trabajos', 'propios', 'colaboraciones'].includes(project.group), project.name);
  }
});
test('separa correctamente trabajos freelance y proyectos propios', () => {
  assert.equal(getProjectsByGroup('trabajos').length, 3);
  assert.equal(getProjectsByGroup('propios').length, 5);
  assert.equal(getProjectsByGroup('colaboraciones').length, 1);
  assert.ok(getProjectsByGroup('trabajos').every(project => project.group === 'trabajos'));
  assert.equal(getProjectsByGroup('colaboraciones')[0].name, 'Qubik Timer');
});
test('las fichas mantienen demo y repositorio como enlaces distintos', () => {
  for (const project of projects.filter(project => project.repo)) {
    assert.match(project.repo, /^https:\/\/github\.com\//, project.name);
    if (project.url) assert.notEqual(project.url, project.repo, project.name);
  }
  assert.equal(byName('QRLY').url, undefined);
  assert.equal(byName('Asistencias SVC').url, undefined);
});
test('SVC y QRLY no anuncian demos públicas mientras están en correcciones', () => {
  for (const name of ['Asistencias SVC', 'QRLY']) {
    const project = byName(name);
    assert.match(project.status, /correcciones/i);
    assert.match(project.detail, /sin demo pública|no tiene demo pública/i);
  }
});
test('bot documental refleja su flujo sin publicar una métrica no verificada', () => {
  const bot = byName('Automatización SENADE');
  assert.match(bot.detail, /16 cédulas/i);
  assert.doesNotMatch(bot.detail, /horas|minutos/i);
  assert.ok(bot.repo.endsWith('/validation-documentals-bot'));
});
test('museo incluye alcance del panel sin referencias a ramas internas', () => {
  const museum = byName('Museo Casa Pulpería Ezequiel Zamora');
  assert.match(museum.detail, /panel administrativo y el backend/i);
  assert.doesNotMatch(museum.detail, /rama dashboard/i);
  assert.ok(museum.stack.includes('Go') && museum.stack.includes('Resend'));
});
test('los destacados derivan de featuredRank en el orden aprobado', () => {
  assert.deepEqual(featuredProjects.map(project => project.name), [
    'Museo Casa Pulpería Ezequiel Zamora',
    'Asistencias SVC',
    'Automatización SENADE',
    'Telegram Lead Bot',
  ]);
  assert.deepEqual(featuredProjects.map(project => project.featuredRank), [1, 2, 3, 4]);
});
test('los tiers cubren los nueve proyectos sin solapamientos ni duplicados', () => {
  assert.equal(featuredProjects.length, 4);
  assert.equal(secondaryProjects.length, 5);
  const tierNames = [...featuredProjects, ...secondaryProjects].map(project => project.name);
  assert.equal(tierNames.length, projects.length);
  assert.equal(new Set(tierNames).size, projects.length);
  assert.ok(secondaryProjects.every(project => project.featuredRank === undefined));
});
test('cada destacado usa una narrativa específica del proyecto', () => {
  assert.ok(featuredProjects.every(project => Array.isArray(project.caseStudy) && project.caseStudy.length >= 3));
  const narratives = featuredProjects.map(project => project.caseStudy.map(section => section.label).join(' → '));
  assert.equal(new Set(narratives).size, featuredProjects.length);
});
test('los tiers preservan el orden original y los grupos 3/5/1', () => {
  assert.deepEqual(projects.map(project => project.name), [
    'Qubik Timer',
    'NEZT',
    'Automatización SENADE',
    'Museo Casa Pulpería Ezequiel Zamora',
    'Suárez Vóley',
    'LS Acondicionadores',
    'Telegram Lead Bot',
    'Asistencias SVC',
    'QRLY',
  ]);
  assert.deepEqual(secondaryProjects.map(project => project.name), [
    'Qubik Timer',
    'NEZT',
    'Suárez Vóley',
    'LS Acondicionadores',
    'QRLY',
  ]);
  assert.equal(getProjectsByGroup('trabajos').length, 3);
  assert.equal(getProjectsByGroup('propios').length, 5);
  assert.equal(getProjectsByGroup('colaboraciones').length, 1);
});

