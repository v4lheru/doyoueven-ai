import { lazy, Suspense, type ComponentType } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { pages, missing } from './data/site';
import Seo from './components/Seo';

const loaders = import.meta.glob<{ default: ComponentType }>('./pages/*.tsx');
const components = Object.fromEntries(Object.entries(loaders).map(([file, load]) => [file, lazy(load)]));
const routes = [...pages, missing].map((page) => {
  const Component = components['./pages/' + page.component + '.tsx'];
  return (
    <Route
      key={page.path}
      path={page === missing ? '*' : page.path}
      element={
        <>
          <Seo page={page} />
          <Component />
        </>
      }
    />
  );
});
export default function App() {
  return (
    <Suspense fallback={<div className="page-loading" role="status" aria-label="Loading page" />}>
      <Routes>
        {routes}
        <Route path="/winteranalytics2026" element={<Navigate to="/speaking#winter-analytics" replace />} />
      </Routes>
    </Suspense>
  );
}
