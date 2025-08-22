import React, { lazy, Suspense } from 'react';
import ErrorBoundary from './errorBoundary';

const loadable = (importFunc, { fallback = null } = { fallback: null }) => {
  const LazyComponent = lazy(importFunc);

  const LazyNewComponent = lazy(() => import(importFunc).catch((error) => {
    console.error('Failed to load:', error);
    console.log(importFunc);
    // mandatory return
    return { default: () => <div>Error loading the component.</div> };
  })
  );
  return props => (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <Suspense fallback={fallback}>
        <LazyComponent {...props} />
      </Suspense>
    </ErrorBoundary>
  );
};

export default loadable;
