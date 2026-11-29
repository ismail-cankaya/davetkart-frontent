import { api, unwrapEnvelope } from './api';
import type { Invitation } from '../types';

export interface PreviewLink {
  url: string;
  expiresAt: string;
}

/** Bağlantının yolunu ve sorgusunu `origin`'e taşır (imza göreli, K328); çözülemezse olduğu gibi döner. */
export function onOrigin(url: string, origin: string): string {
  try {
    const parsed = new URL(url, origin);
    return `${origin}${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return url;
  }
}

/**
 * "Telefonda aç" (Faz 29.4, K328). Tembel modül: yalnızca düğme ve önizleme sayfası yükler.
 * Ayrıntı: docs/rehber/src/services/previewLink.md
 */
export const previewLinkService = {
  /**
   * Sahibine 24 saatlik imzalı bağlantı; sayfanın açıldığı adrese taşınır (Faz 30, F30-02): yerelde sunucunun
   * `FRONTEND_URL`'i `localhost` olsa da QR, telefonun ulaşabildiği adresi taşır. Canlıda iki adres aynıdır.
   */
  async create(id: string, origin: string | null = typeof window === 'undefined' ? null : window.location.origin): Promise<PreviewLink> {
    const { data } = await api.post<unknown>(`/invitations/${id}/preview-link`);
    const body = unwrapEnvelope(data) as Partial<PreviewLink>;
    if (typeof body?.url !== 'string' || typeof body.expiresAt !== 'string') throw new Error('Unexpected preview-link response shape');
    return { url: origin ? onOrigin(body.url, origin) : body.url, expiresAt: body.expiresAt };
  },

  /**
   * İmzalı önizleme: sorgu dizesi (`?expires&signature`) olduğu gibi API'ye taşınır (göreli imza). Yük misafir ucuyla
   * aynı biçimde; misafir servisini içe aktarmıyoruz ki o modül misafir sayfasından ayrı parçaya düşmesin (K237).
   */
  async open(id: string, search: string): Promise<Invitation> {
    const { data } = await api.get<unknown>(`/public/invitations/${id}/preview${search}`);
    const body = unwrapEnvelope(data) as { invitation?: Partial<Invitation> & { guestUploads?: boolean } } | null;
    const wire = body?.invitation;
    if (!wire) throw new Error('Unexpected preview response shape');
    return {
      ...(wire as Invitation),
      bankName: wire.bankName ?? '',
      accountHolder: wire.accountHolder ?? '',
      iban: wire.iban ?? '',
      giftOptions: wire.giftOptions ?? [],
      rsvpDeadline: wire.rsvpDeadline ?? '',
      askMenuPreference: wire.askMenuPreference ?? false,
      galleryImages: (wire.galleryImages ?? []).map((image) => ({ id: null, url: image.url })),
      timelineEvents: (wire.timelineEvents ?? []).map((event, index) => ({ ...event, id: null, localKey: `pre-${index}` }))
    };
  }
};
