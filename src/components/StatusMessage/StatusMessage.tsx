import type { ReactNode } from 'react';
import styles from './StatusMessage.module.css';

interface StatusMessageProps {
  title: string;
  text?: string;
  children?: ReactNode;
}

export function StatusMessage({ title, text, children }: StatusMessageProps) {
  return (
    <div className={styles.message}>
      <p className={styles.title}>{title}</p>
      {text && <p className={styles.text}>{text}</p>}
      {children}
    </div>
  );
}
