import { useEffect, RefObject } from 'react';

/**
 * Hook that handles clicks outside of the specified element(s)
 */
export function useOnClickOutside(
  refs: RefObject<HTMLElement>[] | RefObject<HTMLElement>,
  handler: (event: MouseEvent | TouchEvent) => void
) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      // If refs is not an array, make it one
      const refsArray = Array.isArray(refs) ? refs : [refs];
      
      // Do nothing if clicking any ref's element or descendent elements
      if (refsArray.some(ref => 
          ref.current && 
          ref.current.contains(event.target as Node)
      )) {
        return;
      }

      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [refs, handler]);
}
