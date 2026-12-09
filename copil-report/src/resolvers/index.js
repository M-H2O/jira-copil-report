import Resolver from '@forge/resolver';

const resolver = new Resolver();

resolver.define('getText', (req) => {
  console.log(req);
  return { total: 42, libelle: 'tickets ouverts' };
});
export const handler = resolver.getDefinitions();