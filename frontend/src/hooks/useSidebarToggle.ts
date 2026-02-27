import { useState, useEffect } from 'react';

export function useSidebarToggle() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 900) setOpen(false);
      else setOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return [open, setOpen] as const;
}
