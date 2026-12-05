import { Component, Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import LogoFallback from './LogoFallback';
import { useMediaQuery, useWebGLSupport } from '../../hooks/useUI';

const LazyLogoCanvas = lazy(() => import('./LogoCanvas'));

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.warn('3D logo scene could not be displayed; using fallback.', error);
    }
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export default function LogoStage() {
  const reduceMotion = useReducedMotion();
  const isCompact = useMediaQuery('(max-width: 767px)');
  const webglSupported = useWebGLSupport();
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (reduceMotion || !webglSupported) return undefined;

    let timeoutId;
    const schedule = () => {
      timeoutId = window.setTimeout(() => setSceneReady(true), isCompact ? 420 : 280);
    };

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(schedule, {
        timeout: isCompact ? 1600 : 1100,
      });
      return () => {
        window.cancelIdleCallback?.(idleId);
        window.clearTimeout(timeoutId);
      };
    }

    schedule();
    return () => window.clearTimeout(timeoutId);
  }, [isCompact, reduceMotion, webglSupported]);

  if (sceneReady && webglSupported && !reduceMotion) {
    return (
      <div className="logo-canvas-shell">
        <Suspense fallback={<LogoFallback animated />}>
          <SceneBoundary fallback={<LogoFallback animated={false} />}>
            <LazyLogoCanvas compact={isCompact} />
          </SceneBoundary>
        </Suspense>
        <span className="logo-canvas-note">
          {isCompact ? 'Drag to explore' : 'Move your cursor to explore'}
        </span>
      </div>
    );
  }

  return <LogoFallback animated={!reduceMotion} />;
}
