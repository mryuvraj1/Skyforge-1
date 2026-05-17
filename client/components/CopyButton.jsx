'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CopyButton({ value, label = 'Copy', className = '' }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(typeof value === 'string' ? value : JSON.stringify(value, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }
  return <button onClick={copy} className={`btn-ghost inline-flex items-center gap-2 ${className}`}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : label}</button>;
}
