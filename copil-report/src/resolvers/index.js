import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

// JQL that defines "open tickets" for the test project.
// statusCategory != Done = every status that Jira does not classify as finished.
const OPEN_ISSUES_JQL = 'project = ITS AND statusCategory != Done';

resolver.define('getText', async () => {
  // Count-only request: Jira returns a number, never the tickets themselves.
  const response = await api.asUser().requestJira(route`/rest/api/3/search/approximate-count`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ jql: OPEN_ISSUES_JQL }),
  });

  // If Jira refuses (bad JQL, missing permission...), stop with a clear error.
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Jira count failed (${response.status}): ${errorText}`);
  }

  const result = await response.json(); // shape: { count: 12 }

  return {
    total: result.count,
    libelle: 'tickets ouverts',
    jql: OPEN_ISSUES_JQL, // golden rule: every number carries its source query
  };
});

export const handler = resolver.getDefinitions();