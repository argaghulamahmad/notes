import {useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';

// Command palette (Ctrl/Cmd + K). Controlled by the parent: `open`, `onClose`,
// and `commands` = [{id, label, hint, run}]. Keyboard: type to filter, Up/Down
// to move, Enter to run, Escape to close. Focus returns to the opener on close.
export default function CommandPalette({open, onClose, commands}) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const openerRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.hint ?? ''}`.toLowerCase().includes(q),
    );
  }, [query, commands]);

  useEffect(() => {
    if (open) {
      openerRef.current = document.activeElement;
      setQuery('');
      setActive(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 0);
      return () => window.clearTimeout(id);
    }
    if (openerRef.current && typeof openerRef.current.focus === 'function') {
      openerRef.current.focus();
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  if (!open) {
    return null;
  }

  const run = (command) => {
    if (!command) return;
    onClose();
    command.run();
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(results[active]);
    }
  };

  return (
    <div
      className="cmdk-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <div
        className="cmdk"
        role="dialog"
        aria-modal="true"
        aria-label="Cari dan jalankan perintah"
        onKeyDown={onKeyDown}>
        <input
          ref={inputRef}
          className="cmdk__input"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-list"
          aria-autocomplete="list"
          aria-activedescendant={
            results[active] ? `cmdk-opt-${active}` : undefined
          }
          placeholder="Ketik perintah, judul post, atau tag"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <ul id="cmdk-list" role="listbox" className="cmdk__list">
          {results.length === 0 && (
            <li className="cmdk__empty" role="presentation">
              Tidak ada hasil
            </li>
          )}
          {results.map((command, index) => (
            <li
              key={command.id}
              id={`cmdk-opt-${index}`}
              role="option"
              aria-selected={index === active}
              className={clsx('cmdk__item', index === active && 'is-active')}
              onMouseEnter={() => setActive(index)}
              onClick={() => run(command)}>
              <span>{command.label}</span>
              {command.hint && (
                <span className="cmdk__hint">{command.hint}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
