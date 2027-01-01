'use client'

import React from "react";
import styles from "./resume.module.css";

// Tracks which section is behind it, so CSS can match the header to it
export default function Header({ children }: { children: React.ReactNode }) {
    const [section, setSection] = React.useState<string>();

    React.useEffect(() => {
        // Shrinks the watched area to a line through the header
        const observer = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
            setSection(current => isIntersecting ? target.id : current === target.id ? undefined : current);
        }), { rootMargin: '-4% 0px -96%' });
        document.querySelectorAll('main section[id]').forEach(target => observer.observe(target));
        return () => observer.disconnect();
    }, []);

    return <header className={styles.header} data-section={section}>{children}</header>;
}
