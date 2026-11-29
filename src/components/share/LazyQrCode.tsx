import React, { Component, Suspense, lazy, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18nEditor';

const QrCode = lazy(() => import('./QrCode'));

class QrBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Tembel QR (K327, K328) ve kendi hata sınırı (Faz 30): parça yüklenemezse yalnızca QR'ın yerine not çıkar; pencere ve
 * bağlantıyı kopyala çalışmaya devam eder. Ayrıntı: docs/rehber/src/components/share/LazyQrCode.md
 */
export function LazyQrCode({ value, size = 184, label }: { value: string; size?: number; label: string }) {
  const { t } = useTranslation();
  const box = { width: size, height: size };
  return (
    <QrBoundary
      fallback={
        <p role="status" style={box} className="grid place-items-center rounded-2xl bg-white px-4 text-center text-[12px] text-ink/70">
          {t('textEditor.share.qrFailed')}
        </p>
      }
    >
      <Suspense fallback={<div style={box} className="animate-pulse rounded-2xl bg-white" />}>
        <QrCode value={value} size={size} label={label} />
      </Suspense>
    </QrBoundary>
  );
}
