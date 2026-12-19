import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useI18n } from '../../i18n';

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({
  value,
  label,
  disabled,
  className = '',
  compact,
}: {
  value: string;
  label?: string;
  disabled?: boolean;
  className?: string;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const text = label ?? t.common.copy;
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const onClick = useCallback(async () => {
    const ok = await writeToClipboard(value);
    setState(ok ? 'copied' : 'failed');
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 1800);
  }, [value]);

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || !value}
      className={`btn btn-sm ${compact ? 'btn-icon' : ''} ${className}`}
      aria-label={text}
      title={text}
    >
      {state === 'copied' ? (
        <Check size={14} className="text-ok" />
      ) : (
        <Copy size={14} className={state === 'failed' ? 'text-danger' : ''} />
      )}
      {!compact && (
        <span>
          {state === 'copied' ? t.common.copied : state === 'failed' ? t.common.copyFailed : text}
        </span>
      )}
    </button>
  );
}
