import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function ResponsiveGrid({ label, className, children }) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <button
        type="button"
        className="gridToggle"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(value => !value)}
      >
        {label}
        <ChevronDown size={20} aria-hidden="true" />
      </button>
      <div id={id} className={className}>{children}</div>
    </>
  );
}
