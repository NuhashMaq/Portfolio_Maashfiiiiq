import {
  profile,
  experience,
  projects,
  skills,
  research,
  leadership,
  event,
  conference,
  certifications,
  sourceLink,
  resume,
} from './index';

export const findProject = (q: string) =>
  projects.find((p) =>
    p.keywords.some((k) => new RegExp('\\b' + k + '\\b', 'i').test(q))
  );

export function answerFromProfile(question: string) {
  const q = question.toLowerCase();
  const p = findProject(q);
  const sections = (rows: string[]) => rows.join('\n\n');
  if (/(contact|e-?mail|reach you|linkedin|phone|github)/.test(q) && !p)
    return (
      'Email me at [' +
      profile.email +
      '](mailto:' +
      profile.email +
      '). You can also find me on [LinkedIn](' +
      profile.linkedin +
      ') and [GitHub](' +
      profile.github +
      ').'
    );
  if (/(résumé|resume|\bcv\b)/.test(q))
    return (
      '[Open my current résumé](' +
      resume.url +
      ') (' +
      resume.pages +
      ' pages, ' +
      resume.updated +
      ').'
    );
  if (
    /(onuronon|ruet cultural|leadership|ovijatrik|sdar|clubs?|সৃজনের|dance|music competition)/.test(
      q
    )
  )
    return sections([
      ...leadership.map(
        (l) => '**' + l.role + '** · ' + l.club + ', ' + l.organization
      ),
      '**' + event.title + ' · ' + event.date + '**',
      event.description + ' ' + event.venues,
    ]);
  if (/(research|icace|papers?|forecast|traffic|air quality)/.test(q))
    return sections([
      'I’m first author on two forecasting studies for the ' + conference + '.',
      ...research.map(
        (r) => '**' + r.title + '**\n\n' + r.method + ' ' + r.result
      ),
    ]);
  if (p)
    return sections([
      '**' + p.name + '**',
      p.method,
      p.evidence,
      p.scope,
      sourceLink(p) ? '[View source on GitHub](' + sourceLink(p) + ')' : '',
    ]);
  if (/(project|built|show me your work)/.test(q))
    return 'My projects range from search and language models to computer vision and frontend design. Select a project below to see the implementation and its limits.';
  if (/(certif|credentials|training courses)/.test(q))
    return sections(
      certifications.map(
        (c) =>
          '**' + c.name + '** · ' + c.issuer + (c.note ? ' · ' + c.note : '')
      )
    );
  if (/(skill|stack|technolog|programming)/.test(q))
    return sections(
      Object.entries(skills).map(([k, v]) => '**' + k + '** · ' + v.join(', '))
    );
  if (
    /(open to|looking for|hiring|goals|opportunit|available|availability)/.test(
      q
    )
  )
    return (
      profile.goal +
      ' I’m based in ' +
      profile.location +
      '. [Contact me](mailto:' +
      profile.email +
      ').'
    );
  const employer = experience.find((e) =>
    q.includes(e.company.split('.')[0].split(' ')[0].toLowerCase())
  );
  if (employer || /(experience|work|intern|career|jobs)/.test(q))
    return sections(
      (employer ? [employer] : experience).map(
        (e) =>
          '**' +
          e.role +
          ' · ' +
          e.company +
          '** (' +
          e.dates +
          ')\n\n' +
          e.description +
          ' ' +
          e.detail
      )
    );
  if (/(education|university|study|ruet|degree)/.test(q))
    return (
      profile.education +
      ', ' +
      profile.university +
      ' · ' +
      profile.studyPeriod +
      '. ' +
      profile.school +
      '.'
    );
  if (/(hobb|outside|interest|free time)/.test(q)) return profile.interests;
  if (
    /(yourself|who are you|mashfiq|introduce|about you|^hi\b|hello|location|based)/.test(
      q
    )
  )
    return (
      'I’m ' +
      profile.name +
      ', an AI engineer based in ' +
      profile.location +
      '. ' +
      profile.intro
    );
  return (
    'I couldn’t match that question to a portfolio entry. Try a project name, ask about my experience or research, or [email me](mailto:' +
    profile.email +
    ').'
  );
}
