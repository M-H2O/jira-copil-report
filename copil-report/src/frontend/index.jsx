import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    invoke('getText', { example: 'my-invoke-variable' })
      .then(setData)
      .catch((err) => console.error('Erreur invoke :', err));
  }, []);

  if (!data) {
    return <Text>Chargement...</Text>;
  }

  return (
    <>
      <Text>Test de changement de texte par Marius, lets goo Hello World !!</Text>
      <Text>{data.total} {data.libelle}</Text>
    </>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);