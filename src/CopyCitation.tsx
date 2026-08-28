import { useState } from 'react';

export function CopyCitation({ text }: { text: string }) {
  const [status, setStatus] = useState('Copy');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      textArea.remove();
      setStatus('Copied');
    }

    window.setTimeout(() => setStatus('Copy'), 1800);
  }

  return (
    <button className="copy-button" type="button" onClick={copy}>
      <span aria-hidden="true">{status === 'Copied' ? '✓' : '□'}</span>
      <span aria-live="polite">{status}</span>
    </button>
  );
}
