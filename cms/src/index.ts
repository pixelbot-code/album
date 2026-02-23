import type { Core } from '@strapi/strapi';

type Strapi = Core.Strapi;

const seedCountries = async (strapi: Strapi) => {
  const count = await strapi.entityService.count('api::country.country');
  if (count > 0) return;

  const countries = [
    { name: 'Colombia', fifa_code: 'COL', region: 'CONMEBOL', primary_color: '#0b1120', secondary_color: '#fbff12' },
    { name: 'Argentina', fifa_code: 'ARG', region: 'CONMEBOL', primary_color: '#0b1523', secondary_color: '#7dd3fc' },
    { name: 'Brasil', fifa_code: 'BRA', region: 'CONMEBOL', primary_color: '#052e16', secondary_color: '#fde047' },
    { name: 'España', fifa_code: 'ESP', region: 'UEFA', primary_color: '#1f0a0a', secondary_color: '#f97316' },
    { name: 'Estados Unidos', fifa_code: 'USA', region: 'CONCACAF', primary_color: '#111827', secondary_color: '#f87171' },
    { name: 'Francia', fifa_code: 'FRA', region: 'UEFA', primary_color: '#0f172a', secondary_color: '#38bdf8' }
  ];

  for (const country of countries) {
    await strapi.entityService.create('api::country.country', { data: country });
  }
};

const seedTournament = async (strapi: Strapi) => {
  const count = await strapi.entityService.count('api::tournament.tournament');
  if (count > 0) return;

  await strapi.entityService.create('api::tournament.tournament', {
    data: {
      name: 'El Reto Mundial 2026',
      code: 'reto-mundial-2026',
      year: 2026,
      scope: 'world',
      status: 'planning',
      start_date: '2026-06-01',
      end_date: '2026-07-19',
      description: 'Temporada base para el Mundial 2026 y futuras expansiones.'
    }
  });
};

const seedBoosters = async (strapi: Strapi) => {
  const count = await strapi.entityService.count('api::booster.booster');
  if (count > 0) return;

  const boosters = [
    { name: 'Doble Punto', description: 'Duplica el puntaje de una predicción por jornada.', multiplier: 2, usage_limit: 1 },
    { name: 'Blindaje', description: 'Evita penalización por inactividad en un partido.', multiplier: 1, usage_limit: 1 },
    { name: 'Capitán x2', description: 'Aplica multiplicador al jugador clave en fantasy.', multiplier: 2, usage_limit: 1, premium_only: true }
  ];

  for (const booster of boosters) {
    await strapi.entityService.create('api::booster.booster', { data: booster });
  }
};

const seedDisclaimer = async (strapi: Strapi) => {
  const count = await strapi.entityService.count('api::disclaimer.disclaimer');
  if (count > 0) return;

  await strapi.entityService.create('api::disclaimer.disclaimer', {
    data: {
      locale_code: 'es-CO',
      content:
        'EL RETO MUNDIAL es una plataforma independiente de entretenimiento deportivo. No está afiliada a FIFA ni a federaciones oficiales. Los nombres de jugadores se usan como información factual y los avatares son representaciones artísticas.',
      active: true,
      effective_from: '2025-01-01'
    }
  });
};

const seedMatches = async (strapi: Strapi) => {
  const count = await strapi.entityService.count('api::match.match');
  if (count > 0) return;

  const tournament = (await strapi.entityService.findMany('api::tournament.tournament', { filters: { code: 'reto-mundial-2026' }, limit: 1 }))[0];
  const countries = await strapi.entityService.findMany('api::country.country', { filters: { fifa_code: { $in: ['COL', 'ARG'] } }, limit: 2 });

  if (!tournament || countries.length < 2) return;

  const home = countries.find((c) => c.fifa_code === 'COL');
  const away = countries.find((c) => c.fifa_code === 'ARG');
  if (!home || !away) return;

  await strapi.entityService.create('api::match.match', {
    data: {
      tournament: tournament.id,
      stage: 'group',
      kickoff: '2026-06-05T20:00:00.000Z',
      home_country: home.id,
      away_country: away.id,
      status: 'scheduled',
      odds_snapshot: { home: 2.3, draw: 3.1, away: 2.7 }
    }
  });
};

const seedLeagues = async (strapi: Strapi) => {
  const count = await strapi.entityService.count('api::league.league');
  if (count > 0) return;

  const tournament = (await strapi.entityService.findMany('api::tournament.tournament', { filters: { code: 'reto-mundial-2026' }, limit: 1 }))[0];

  await strapi.entityService.create('api::league.league', {
    data: {
      name: 'Liga Global Demo',
      type: 'public',
      owner_sub: 'demo-owner',
      join_code: 'GLOBAL2026',
      region: 'global',
      tournament: tournament?.id ?? null,
      settings: { maxMembers: 5000 }
    }
  });
};

const seedData = async (strapi: Strapi) => {
  await seedCountries(strapi);
  await seedTournament(strapi);
  await seedBoosters(strapi);
  await seedDisclaimer(strapi);
  await seedMatches(strapi);
  await seedLeagues(strapi);
};

export default {
  register() {},
  async bootstrap({ strapi }: { strapi: Strapi }) {
    await seedData(strapi);
  }
};
