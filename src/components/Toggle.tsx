'use client'

import React from "react";

// Re-renders toggles when a preference on <html> changes
const subscribe = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
};

// Saves a preference and mirrors it onto <html data-{name}> for CSS
// With activeLabel it's a button labeled with the action it takes
export default function Toggle({ name, value, label, activeLabel }: { name: string, value: string, label: string, activeLabel?: string }) {
    const on = React.useSyncExternalStore(subscribe, () => document.documentElement.dataset[name] === value, () => false);

    const toggle = () => {
        const next = !on;
        if (next) document.documentElement.dataset[name] = value;
        else delete document.documentElement.dataset[name];
        if (name === 'view') window.scrollTo({ top: 0, behavior: 'instant' }); // the views don't line up
        try {
            if (next) localStorage.setItem(`catie:${name}`, value);
            else localStorage.removeItem(`catie:${name}`);
        } catch {}
    }

    return activeLabel
        ? <button type="button" onClick={toggle}>{on ? activeLabel : label}</button>
        : <label><input type="checkbox" checked={on} onChange={toggle} /> {label}</label>;
}
