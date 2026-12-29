import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    const base = 'CUET Career Club';
    document.title = title ? `${title} — ${base}` : `${base} — More Than a Club`;
  }, [title]);
}
