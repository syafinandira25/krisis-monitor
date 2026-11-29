export type Platform = 'X' | 'Instagram' | 'TikTok' | 'Facebook';
export type PlatformFilter = 'Semua' | Platform;
export type Sentiment = 'positif' | 'netral' | 'negatif';
export type SentimentFilter = 'semua' | Sentiment;
export type CrisisLevel = 'Rendah' | 'Sedang' | 'Tinggi';

export interface DailyPlatformMetric {
  dateLabel: string;
  fullDate: string;
  mentions: number;
  negatif: number; // percentage 0-100
  netral: number;  // percentage 0-100
  positif: number; // percentage 0-100
}

export interface MentionItem {
  id: string;
  accountName: string;
  handle: string;
  comment: string;
  platform: Platform;
  sentiment: Sentiment;
  timestamp: string;
  dateLabel: string;
  reach: number;
  handled: boolean;
}

export const PLATFORM_TRENDS: Record<Platform, DailyPlatformMetric[]> = {
  X: [
    { dateLabel: '16 Nov', fullDate: '16 November 2026', mentions: 260, negatif: 40.0, netral: 38.0, positif: 22.0 },
    { dateLabel: '17 Nov', fullDate: '17 November 2026', mentions: 310, negatif: 46.0, netral: 35.0, positif: 19.0 },
    { dateLabel: '18 Nov', fullDate: '18 November 2026', mentions: 400, negatif: 54.0, netral: 31.0, positif: 15.0 },
    { dateLabel: '19 Nov', fullDate: '19 November 2026', mentions: 590, negatif: 66.0, netral: 23.0, positif: 11.0 },
    { dateLabel: '20 Nov', fullDate: '20 November 2026', mentions: 510, negatif: 61.0, netral: 26.0, positif: 13.0 },
    { dateLabel: '21 Nov', fullDate: '21 November 2026', mentions: 420, negatif: 56.0, netral: 29.0, positif: 15.0 },
    { dateLabel: '22 Nov', fullDate: '22 November 2026', mentions: 360, negatif: 52.0, netral: 32.0, positif: 16.0 },
  ],
  Instagram: [
    { dateLabel: '16 Nov', fullDate: '16 November 2026', mentions: 145, negatif: 14.0, netral: 42.0, positif: 44.0 },
    { dateLabel: '17 Nov', fullDate: '17 November 2026', mentions: 160, negatif: 16.5, netral: 41.5, positif: 42.0 },
    { dateLabel: '18 Nov', fullDate: '18 November 2026', mentions: 185, negatif: 19.0, netral: 43.0, positif: 38.0 },
    { dateLabel: '19 Nov', fullDate: '19 November 2026', mentions: 225, negatif: 25.0, netral: 40.0, positif: 35.0 },
    { dateLabel: '20 Nov', fullDate: '20 November 2026', mentions: 205, negatif: 21.0, netral: 41.0, positif: 38.0 },
    { dateLabel: '21 Nov', fullDate: '21 November 2026', mentions: 180, negatif: 17.5, netral: 42.5, positif: 40.0 },
    { dateLabel: '22 Nov', fullDate: '22 November 2026', mentions: 165, negatif: 15.0, netral: 41.0, positif: 44.0 },
  ],
  TikTok: [
    { dateLabel: '16 Nov', fullDate: '16 November 2026', mentions: 140, negatif: 27.0, netral: 45.0, positif: 28.0 },
    { dateLabel: '17 Nov', fullDate: '17 November 2026', mentions: 155, negatif: 31.0, netral: 43.0, positif: 26.0 },
    { dateLabel: '18 Nov', fullDate: '18 November 2026', mentions: 185, negatif: 36.0, netral: 42.0, positif: 22.0 },
    { dateLabel: '19 Nov', fullDate: '19 November 2026', mentions: 240, negatif: 45.0, netral: 37.0, positif: 18.0 },
    { dateLabel: '20 Nov', fullDate: '20 November 2026', mentions: 215, negatif: 40.0, netral: 40.0, positif: 20.0 },
    { dateLabel: '21 Nov', fullDate: '21 November 2026', mentions: 180, negatif: 35.0, netral: 42.0, positif: 23.0 },
    { dateLabel: '22 Nov', fullDate: '22 November 2026', mentions: 165, negatif: 32.0, netral: 43.0, positif: 25.0 },
  ],
  Facebook: [
    { dateLabel: '16 Nov', fullDate: '16 November 2026', mentions: 75, negatif: 20.0, netral: 51.0, positif: 29.0 },
    { dateLabel: '17 Nov', fullDate: '17 November 2026', mentions: 82, negatif: 23.0, netral: 49.0, positif: 28.0 },
    { dateLabel: '18 Nov', fullDate: '18 November 2026', mentions: 96, negatif: 27.5, netral: 47.5, positif: 25.0 },
    { dateLabel: '19 Nov', fullDate: '19 November 2026', mentions: 118, negatif: 35.0, netral: 43.0, positif: 22.0 },
    { dateLabel: '20 Nov', fullDate: '20 November 2026', mentions: 112, negatif: 31.0, netral: 46.0, positif: 23.0 },
    { dateLabel: '21 Nov', fullDate: '21 November 2026', mentions: 94, negatif: 26.0, netral: 48.0, positif: 26.0 },
    { dateLabel: '22 Nov', fullDate: '22 November 2026', mentions: 88, negatif: 22.5, netral: 49.5, positif: 28.0 },
  ],
};

export const HIGH_CRISIS_ISSUE_SUMMARY =
  'Lonjakan keluhan transaksi QRIS gagal dan keterlambatan kode OTP memicu eskalasi sentimen negatif di X dan TikTok.';

export const PLATFORM_PREVIOUS_TOTALS: Record<Platform, number> = {
  X: 1790,
  Instagram: 1140,
  TikTok: 950,
  Facebook: 580,
};

export const INITIAL_MENTIONS: MentionItem[] = [
  {
    id: 'm-01',
    accountName: 'Nadia Pratama',
    handle: '@nadiapratama',
    comment: 'Sudah dua jam aplikasi tidak bisa memproses transaksi QRIS, mohon kejelasan resmi dari tim humas segera.',
    platform: 'X',
    sentiment: 'negatif',
    timestamp: '12 menit lalu',
    dateLabel: '22 Nov',
    reach: 18400,
    handled: false,
  },
  {
    id: 'm-02',
    accountName: 'Rizky Ramadhan',
    handle: '@rizky.ramadhan',
    comment: 'Terima kasih atas rilis klarifikasi cepatnya, saldo saya yang sempat tertahan barusan sudah kembali normal.',
    platform: 'Instagram',
    sentiment: 'positif',
    timestamp: '28 menit lalu',
    dateLabel: '22 Nov',
    reach: 5200,
    handled: true,
  },
  {
    id: 'm-03',
    accountName: 'Fajar Nugroho',
    handle: '@fajarnugroho_id',
    comment: 'Ada info pemeliharaan sistem sampai jam berapa ya? Di beranda belum terlihat pengumuman lanjutan.',
    platform: 'X',
    sentiment: 'netral',
    timestamp: '43 menit lalu',
    dateLabel: '22 Nov',
    reach: 3150,
    handled: false,
  },
  {
    id: 'm-04',
    accountName: 'Sinta Wijaya',
    handle: '@sintawijaya.daily',
    comment: 'Antrean layanan pelanggan di DM belum dibalas sejak pagi padahal transfer sedang dibutuhkan mendesak.',
    platform: 'TikTok',
    sentiment: 'negatif',
    timestamp: '1 jam lalu',
    dateLabel: '22 Nov',
    reach: 12900,
    handled: false,
  },
  {
    id: 'm-05',
    accountName: 'Komunitas UMKM Nusantara',
    handle: '@umkmnusantara',
    comment: 'Kami meneruskan informasi jadwal pemulihan layanan ke seluruh anggota merchant agar tidak terjadi kepanikan.',
    platform: 'Facebook',
    sentiment: 'netral',
    timestamp: '2 jam lalu',
    dateLabel: '22 Nov',
    reach: 9400,
    handled: true,
  },
  {
    id: 'm-06',
    accountName: 'Dimas Kusuma',
    handle: '@dimaskusuma',
    comment: 'Transparansi tim komunikasi hari ini patut diapresiasi, update status tiap jam bikin nasabah lebih tenang.',
    platform: 'X',
    sentiment: 'positif',
    timestamp: '2 jam lalu',
    dateLabel: '22 Nov',
    reach: 7600,
    handled: true,
  },
  {
    id: 'm-07',
    accountName: 'Putri Maharani',
    handle: '@putrimaharani_',
    comment: 'Kenapa notifikasi OTP masuknya telat terus ya kalau login dari perangkat baru hari ini?',
    platform: 'Instagram',
    sentiment: 'negatif',
    timestamp: '3 jam lalu',
    dateLabel: '22 Nov',
    reach: 4100,
    handled: false,
  },
  {
    id: 'm-08',
    accountName: 'Bagas Prakoso',
    handle: '@bagasprakoso',
    comment: 'Baru cek siaran pers di portal berita, intinya sedang ada peningkatan kapasitas server malam ini.',
    platform: 'Facebook',
    sentiment: 'netral',
    timestamp: '4 jam lalu',
    dateLabel: '22 Nov',
    reach: 2800,
    handled: false,
  },
  {
    id: 'm-09',
    accountName: 'Aulia Rahma',
    handle: '@auliarahma.co',
    comment: 'Video penjelasan singkat di reels sangat membantu menjelaskan alur pengembalian dana otomatis.',
    platform: 'Instagram',
    sentiment: 'positif',
    timestamp: '5 jam lalu',
    dateLabel: '22 Nov',
    reach: 11200,
    handled: true,
  },
  {
    id: 'm-10',
    accountName: 'Hendra Gunawan',
    handle: '@hendragunawan88',
    comment: 'Jangan cuma minta maaf di template komentar, kasih estimasi waktu pemulihan yang jelas dong.',
    platform: 'X',
    sentiment: 'negatif',
    timestamp: '6 jam lalu',
    dateLabel: '22 Nov',
    reach: 24300,
    handled: false,
  },
  {
    id: 'm-11',
    accountName: 'Clara Oktavia',
    handle: '@clara.oktavia',
    comment: 'Pembayaran tagihan listrik barusan sudah berhasil lancar lagi setelah pembaruan aplikasi versi terbaru.',
    platform: 'TikTok',
    sentiment: 'positif',
    timestamp: '7 jam lalu',
    dateLabel: '22 Nov',
    reach: 6750,
    handled: true,
  },
  {
    id: 'm-12',
    accountName: 'Arif Budiman',
    handle: '@arifbudiman_id',
    comment: 'Apakah layanan transfer antarbank ikut terdampak atau hanya menu pembayaran tagihan saja?',
    platform: 'TikTok',
    sentiment: 'netral',
    timestamp: '8 jam lalu',
    dateLabel: '22 Nov',
    reach: 3900,
    handled: false,
  },
];

export interface DashboardSummary {
  totalMentions: number;
  deltaPercentage: number;
  negativePct: number;
  neutralPct: number;
  positivePct: number;
  crisisLevel: CrisisLevel;
  trend: DailyPlatformMetric[];
}

export function getDashboardSummary(platformFilter: PlatformFilter): DashboardSummary {
  const platforms: Platform[] =
    platformFilter === 'Semua'
      ? ['X', 'Instagram', 'TikTok', 'Facebook']
      : [platformFilter];

  const daysCount = PLATFORM_TRENDS.X.length;
  const trend: DailyPlatformMetric[] = [];

  let totalMentions = 0;
  let weightedNeg = 0;
  let weightedNeu = 0;
  let weightedPos = 0;
  let prevTotal = 0;

  for (const p of platforms) {
    prevTotal += PLATFORM_PREVIOUS_TOTALS[p];
  }

  for (let i = 0; i < daysCount; i++) {
    let dayMentions = 0;
    let dayNegSum = 0;
    let dayNeuSum = 0;
    let dayPosSum = 0;

    for (const p of platforms) {
      const entry = PLATFORM_TRENDS[p][i];
      dayMentions += entry.mentions;
      dayNegSum += entry.mentions * entry.negatif;
      dayNeuSum += entry.mentions * entry.netral;
      dayPosSum += entry.mentions * entry.positif;
    }

    const negPct = Number((dayNegSum / dayMentions).toFixed(1));
    const neuPct = Number((dayNeuSum / dayMentions).toFixed(1));
    const posPct = Number((100 - negPct - neuPct).toFixed(1));

    trend.push({
      dateLabel: PLATFORM_TRENDS.X[i].dateLabel,
      fullDate: PLATFORM_TRENDS.X[i].fullDate,
      mentions: dayMentions,
      negatif: negPct,
      netral: neuPct,
      positif: posPct,
    });

    totalMentions += dayMentions;
    weightedNeg += dayNegSum;
    weightedNeu += dayNeuSum;
    weightedPos += dayPosSum;
  }

  const negativePct = Number((weightedNeg / totalMentions).toFixed(1));
  const neutralPct = Number((weightedNeu / totalMentions).toFixed(1));
  const positivePct = Number((100 - negativePct - neutralPct).toFixed(1));
  const deltaPercentage = Number((((totalMentions - prevTotal) / prevTotal) * 100).toFixed(1));

  let crisisLevel: CrisisLevel = 'Rendah';
  if (negativePct >= 40) {
    crisisLevel = 'Tinggi';
  } else if (negativePct >= 22) {
    crisisLevel = 'Sedang';
  }

  return {
    totalMentions,
    deltaPercentage,
    negativePct,
    neutralPct,
    positivePct,
    crisisLevel,
    trend,
  };
}
