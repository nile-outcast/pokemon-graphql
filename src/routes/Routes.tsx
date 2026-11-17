import * as React from 'react';
import { Route, Switch } from 'react-router-dom';

const components = {
  Home: React.lazy(() => import('src/containers/Home')),
  Pokedex: React.lazy(() => import('src/containers/Pokedex')),
  Legendaries: React.lazy(() => import('src/containers/Legendaries')),
};

export const routes: Array<{ path: string; label: keyof typeof components }> = [
  {
    path: '/',
    label: 'Home',
  },
  {
    path: '/pokedex',
    label: 'Pokedex',
  },
  {
    path: '/legendaries',
    label: 'Legendaries',
  },
];

export const Routes = (): JSX.Element => {
  return (
    <React.Suspense fallback={null}>
      <Switch>
        {routes.map((route, idx) => {
          const Component = components[route.label];

          return (
            <Route key={idx} exact path={route.path}>
              <Component />
            </Route>
          );
        })}
      </Switch>
    </React.Suspense>
  );
};
