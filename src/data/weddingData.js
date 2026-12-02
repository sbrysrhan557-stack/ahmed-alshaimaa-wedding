export const weddingData = {
  bismillah: 'بسم الله الرحمن الرحيم',
  couple: {
    groomFull: 'الدكتور أحمد',
    brideFull: 'الدكتورة الشيماء',
    groomShort: 'أحمد',
    brideShort: 'الشيماء',
  },
  opening: {
    buttonLabel: 'افتح دعوة الفرح',
    sealText: 'A & S',
  },
  hero: {
    subtitle: 'بكل الحب ندعوكم لمشاركتنا أجمل لحظات العمر',
    mainDateLabel: 'الأحد ٦ ديسمبر ٢٠٢٦ — الساعة الثامنة مساءً',
  },
  // Target timestamp: December 6, 2026 at 20:00 (Egypt Standard Time UTC+2)
  weddingDateISO: '2026-12-06T20:00:00+02:00',
  events: [
    {
      id: 'dinner',
      title: 'حفل العشاء',
      date: 'الخميس 3 ديسمبر 2026',
      time: null,
      location: 'بمنزل والد العروسة',
      icon: 'dinner',
      accent: 'burgundy',
    },
    {
      id: 'katb-ketab',
      title: 'عقد القران وحفل العريس',
      date: 'السبت 5 ديسمبر 2026',
      time: 'حفل العريس في نفس اليوم',
      location: 'عقد القران بمنزل والد العريس',
      icon: 'rings',
      accent: 'deepgreen',
    },
    {
      id: 'wedding',
      title: 'حفل الزفاف',
      date: 'الأحد 6 ديسمبر 2026',
      time: 'الساعة الثامنة مساءً',
      location: 'قاعة لوسيال بالمحلة الكبرى',
      icon: 'celebration',
      accent: 'gold',
    },
  ],
  venue: {
    name: 'قاعة لوسيال',
    city: 'المحلة الكبرى',
    address: 'طريق محلة أبو علي بجوار شركة النصر',
    buttonLabel: 'عرض الموقع على الخريطة',
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'قاعة لوسيال طريق محلة أبو علي بجوار شركة النصر المحلة الكبرى'
    )}`,
  },
  families: {
    list: ['عائلات أبو سالم', 'عائلات أبو صالح'],
    invitationNote: 'نأمل حضوركم ومشاركتكم فرحتنا، شاكرين لكم تلبية دعوتنا.',
  },
  footer: {
    giftMessage: 'وجودكم هو أجمل هدية لنا.',
    blessing: 'بارك الله لنا وبارك علينا وجمع بيننا في خير.',
  },
  audio: {
    src: 'public\\music\\wedding-music.mp3',
    fallbackNote: 'لإضافة الموسيقى، يرجى تشغيل الصوت من جهازك.',
  },
};