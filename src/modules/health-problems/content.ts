import type { ModuleContent } from '../../data/types'

export const healthProblems: ModuleContent = {
  learn: [
    {
      id: 'rsi',
      title: { en: 'Repetitive strain injury (RSI)', tr: 'Tekrarlayan zorlanma yaralanması (RSI)' },
      text: {
        tr: 'Parmaklarda, bileklerde ve kollarda ağrı ve hasardır. Aynı hareketin uzun süre tekrar edilmesinden kaynaklanır (ör. yazı yazmak, fareye tıklamak).',
        en: 'Pain and damage in the fingers, wrists and arms. It is caused by repeating the same movements for a long time (e.g. typing, clicking a mouse).',
      },
      points: [
        { en: 'Prevent: ergonomic keyboard and mouse, wrist rests, correct posture, regular breaks, hand exercises.', tr: 'Önleme: ergonomik klavye ve fare, bilek desteği, doğru oturuş, düzenli molalar, el egzersizleri.' },
      ],
    },
    {
      id: 'back',
      title: { en: 'Back problems', tr: 'Sırt sorunları' },
      text: {
        tr: 'Uzun süre kötü bir pozisyonda oturmaktan kaynaklanır; ör. ayarlanamayan sandalye veya yanlış yükseklikte ekran.',
        en: 'Caused by sitting in a poor position for long periods, e.g. a chair that cannot be adjusted or a screen at the wrong height.',
      },
      points: [
        { en: 'Prevent: adjustable chair with back support, screen at eye level, feet flat on the floor (or a footrest), regular breaks to walk around.', tr: 'Önleme: sırt destekli ayarlanabilir sandalye, göz hizasında ekran, ayaklar yere düz (veya ayak desteği), dolaşmak için düzenli molalar.' },
      ],
    },
    {
      id: 'eyes',
      title: { en: 'Eye problems', tr: 'Göz sorunları' },
      text: {
        tr: 'Ekrana uzun süre bakmak, ekrandaki parlama (yansıma) ve kötü aydınlatma göz yorgunluğuna yol açar.',
        en: 'Looking at a screen for a long time, glare (reflections) on the screen and poor lighting cause eye strain.',
      },
      points: [
        { en: 'Prevent: anti-glare screen, good lighting, adjust brightness, regular breaks, look into the distance, regular eye tests.', tr: 'Önleme: yansıma önleyici ekran, iyi aydınlatma, parlaklığı ayarlamak, düzenli molalar, uzağa bakmak, düzenli göz muayenesi.' },
      ],
    },
    {
      id: 'headache',
      title: { en: 'Headaches', tr: 'Baş ağrıları' },
      text: {
        tr: 'Ekrana uzun süre bakmak, parlama, kötü aydınlatma ve kötü oturuş baş ağrısına neden olabilir.',
        en: 'Looking at a screen for a long time, glare, poor lighting and poor posture can cause headaches.',
      },
      points: [
        { en: 'Prevent: anti-glare filter, regular breaks, good lighting, correct screen position, regular eye tests.', tr: 'Önleme: yansıma önleyici filtre, düzenli molalar, iyi aydınlatma, doğru ekran konumu, düzenli göz muayenesi.' },
      ],
    },
  ],
  compare: {
    title: { en: 'Causes and prevention', tr: 'Nedenler ve önleme' },
    columns: ['RSI', 'Back problems', 'Eye problems', 'Headaches'],
    rows: [
      {
        label: { en: 'Cause', tr: 'Neden' },
        cells: [
          { en: 'Repeated typing and clicking', tr: 'Tekrarlanan yazma ve tıklama' },
          { en: 'Poor sitting position', tr: 'Kötü oturuş pozisyonu' },
          { en: 'Long screen use, glare', tr: 'Uzun ekran kullanımı, parlama' },
          { en: 'Glare, poor lighting', tr: 'Parlama, kötü aydınlatma' },
        ],
      },
      {
        label: { en: 'Prevention', tr: 'Önleme' },
        cells: [
          { en: 'Ergonomic keyboard, wrist rest, breaks', tr: 'Ergonomik klavye, bilek desteği, molalar' },
          { en: 'Adjustable chair, screen at eye level', tr: 'Ayarlanabilir sandalye, göz hizasında ekran' },
          { en: 'Anti-glare screen, breaks', tr: 'Yansıma önleyici ekran, molalar' },
          { en: 'Good lighting, breaks', tr: 'İyi aydınlatma, molalar' },
        ],
      },
    ],
  },
  sort: {
    title: { en: 'Cause or prevention?', tr: 'Neden mi, önleme mi?' },
    categories: [
      { id: 'cause', label: { en: 'Cause', tr: 'Neden' } },
      { id: 'prevent', label: { en: 'Prevention', tr: 'Önleme' } },
    ],
    items: [
      { id: '1', text: { en: 'Typing for hours without a break', tr: 'Saatlerce molasız yazmak' }, cat: 'cause' },
      { id: '2', text: { en: 'Using a wrist rest', tr: 'Bilek desteği kullanmak' }, cat: 'prevent' },
      { id: '3', text: { en: 'Sunlight reflecting on the screen', tr: 'Ekrana güneş yansıması' }, cat: 'cause' },
      { id: '4', text: { en: 'Anti-glare screen', tr: 'Yansıma önleyici ekran' }, cat: 'prevent' },
      { id: '5', text: { en: 'Chair that cannot be adjusted', tr: 'Ayarlanamayan sandalye' }, cat: 'cause' },
      { id: '6', text: { en: 'Screen at eye level', tr: 'Göz hizasında ekran' }, cat: 'prevent' },
    ],
  },
  match: [
    { id: 'rsi', en: 'RSI', tr: 'Tekrarlayan zorlanma yaralanması', desc: { en: 'Pain from repeated movements', tr: 'Tekrarlanan hareketlerden ağrı' } },
    { id: 'strain', en: 'Eye strain', tr: 'Göz yorgunluğu', desc: { en: 'Tired, sore eyes', tr: 'Yorgun, ağrıyan gözler' } },
    { id: 'glare', en: 'Glare', tr: 'Parlama / yansıma', desc: { en: 'Bright light reflecting on a screen', tr: 'Ekranda yansıyan parlak ışık' } },
    { id: 'posture', en: 'Posture', tr: 'Duruş / oturuş', desc: { en: 'The position of your body', tr: 'Vücudunun pozisyonu' } },
    { id: 'ergo', en: 'Ergonomic', tr: 'Ergonomik', desc: { en: 'Designed to be comfortable and safe', tr: 'Rahat ve güvenli olacak şekilde tasarlanmış' } },
    { id: 'rest', en: 'Wrist rest', tr: 'Bilek desteği', desc: { en: 'Supports the wrist while typing', tr: 'Yazarken bileği destekler' } },
  ],
  scenarios: [
    {
      id: 's1',
      situation: { en: 'An office worker types all day and now has pain in her wrists.', tr: 'Bütün gün yazı yazan bir ofis çalışanının bileklerinde ağrı var.' },
      options: [
        { id: 'rsi', label: { en: 'RSI', tr: 'RSI' } },
        { id: 'eyes', label: { en: 'Eye strain', tr: 'Göz yorgunluğu' } },
      ],
      answer: 'rsi',
      reasons: [
        { en: 'Repeated typing causes RSI; she should use a wrist rest and take regular breaks.', tr: 'Tekrarlanan yazma RSI’ye yol açar; bilek desteği kullanmalı ve düzenli mola vermeli.' },
        { en: 'Glare on the screen causes wrist pain.', tr: 'Ekrandaki parlama bilek ağrısına yol açar.' },
        { en: 'Wrist pain is caused by poor lighting.', tr: 'Bilek ağrısı kötü aydınlatmadan kaynaklanır.' },
      ],
      correctReason: 0,
      explain: { en: 'RSI comes from repeated movements.', tr: 'RSI tekrarlanan hareketlerden kaynaklanır.' },
    },
    {
      id: 's2',
      situation: { en: 'A student’s desk is next to a sunny window and he often gets headaches.', tr: 'Bir öğrencinin masası güneşli bir pencerenin yanında ve sık sık başı ağrıyor.' },
      options: [
        { id: 'glare', label: { en: 'Reduce glare', tr: 'Parlamayı azalt' } },
        { id: 'chair', label: { en: 'Buy a new chair', tr: 'Yeni sandalye al' } },
      ],
      answer: 'glare',
      reasons: [
        { en: 'Sunlight causes glare; use blinds or an anti-glare screen and take breaks.', tr: 'Güneş ışığı parlamaya yol açar; perde veya yansıma önleyici ekran kullanmalı ve mola vermeli.' },
        { en: 'Headaches are only caused by chairs.', tr: 'Baş ağrısının tek nedeni sandalyelerdir.' },
        { en: 'He should type faster.', tr: 'Daha hızlı yazmalı.' },
      ],
      correctReason: 0,
      explain: { en: 'Glare is a common cause of headaches and eye strain.', tr: 'Parlama, baş ağrısı ve göz yorgunluğunun yaygın bir nedenidir.' },
    },
  ],
  check: [
    {
      kind: 'mcq',
      id: 'c1',
      prompt: { en: 'What causes RSI?', tr: 'RSI’ye ne neden olur?' },
      options: [
        { en: 'Repeating the same movements, e.g. typing', tr: 'Aynı hareketleri tekrarlamak, ör. yazı yazmak' },
        { en: 'Glare on the screen', tr: 'Ekrandaki parlama' },
        { en: 'A slow internet connection', tr: 'Yavaş internet bağlantısı' },
      ],
      answer: 0,
      explain: { en: 'RSI = repetitive strain injury.', tr: 'RSI = tekrarlayan zorlanma yaralanması.' },
    },
    {
      kind: 'tf',
      id: 'c2',
      prompt: { en: 'An adjustable chair helps to prevent back problems.', tr: 'Ayarlanabilir sandalye sırt sorunlarını önlemeye yardım eder.' },
      answer: true,
      explain: { en: 'True. It supports a good sitting position.', tr: 'Doğru. İyi bir oturuş pozisyonunu destekler.' },
    },
    {
      kind: 'fill',
      id: 'c3',
      prompt: { en: 'An anti-___ screen reduces reflections.', tr: 'Anti-___ ekran yansımaları azaltır.' },
      bank: ['glare', 'virus', 'noise', 'static'],
      answer: 'glare',
      explain: { en: 'Anti-glare screens reduce eye strain and headaches.', tr: 'Yansıma önleyici ekranlar göz yorgunluğunu ve baş ağrısını azaltır.' },
    },
    {
      kind: 'mcq',
      id: 'c4',
      prompt: { en: 'Which strategy helps prevent ALL four health problems?', tr: 'Hangi yöntem dört sağlık sorununun HEPSİNİ önlemeye yardım eder?' },
      options: [
        { en: 'Taking regular breaks', tr: 'Düzenli mola vermek' },
        { en: 'Using a wrist rest', tr: 'Bilek desteği kullanmak' },
        { en: 'Using a footrest', tr: 'Ayak desteği kullanmak' },
      ],
      answer: 0,
      explain: { en: 'Regular breaks help with RSI, back, eyes and headaches.', tr: 'Düzenli molalar RSI, sırt, göz ve baş ağrısına karşı yardımcı olur.' },
    },
  ],
  exam: [
    {
      id: 'e1',
      command: 'Describe',
      marks: 3,
      prompt: { en: 'Describe the cause of RSI and two ways to prevent it.', tr: 'RSI’nin nedenini ve önlemenin iki yolunu açıklayınız.' },
      points: [
        { point: { en: 'Cause: repeated movements such as typing or using a mouse for long periods.', tr: 'Neden: uzun süre yazı yazmak veya fare kullanmak gibi tekrarlanan hareketler.' }, keywords: [['repeat'], ['typing'], ['mouse'], ['clicking']] },
        { point: { en: 'Ergonomic keyboard/mouse or wrist rest.', tr: 'Ergonomik klavye/fare veya bilek desteği.' }, keywords: [['ergonomic'], ['wrist rest'], ['wrist support']] },
        { point: { en: 'Regular breaks / hand exercises / correct posture.', tr: 'Düzenli molalar / el egzersizleri / doğru oturuş.' }, keywords: [['break'], ['exercise'], ['posture']] },
      ],
      model: { en: 'RSI is caused by repeating the same movements, such as typing, for long periods. It can be prevented by using a wrist rest and by taking regular breaks.', tr: 'RSI, yazı yazmak gibi aynı hareketlerin uzun süre tekrarlanmasından kaynaklanır. Bilek desteği kullanarak ve düzenli mola vererek önlenebilir.' },
    },
    {
      id: 'e2',
      command: 'Explain',
      marks: 2,
      prompt: { en: 'Explain how a student can reduce eye strain when using a computer.', tr: 'Bir öğrencinin bilgisayar kullanırken göz yorgunluğunu nasıl azaltabileceğini açıklayınız.' },
      points: [
        { point: { en: 'Use an anti-glare screen / reduce glare / good lighting.', tr: 'Yansıma önleyici ekran / parlamayı azaltmak / iyi aydınlatma.' }, keywords: [['glare'], ['lighting'], ['light'], ['brightness']] },
        { point: { en: 'Take regular breaks / look into the distance / eye tests.', tr: 'Düzenli mola / uzağa bakmak / göz muayenesi.' }, keywords: [['break'], ['distance'], ['eye test'], ['optician']] },
      ],
      model: { en: 'Use an anti-glare screen so there are fewer reflections, and take regular breaks so the eyes can rest.', tr: 'Yansımaların azalması için yansıma önleyici ekran kullanmalı ve gözlerin dinlenmesi için düzenli mola vermeli.' },
    },
  ],
  vocab: [
    { en: 'Repetitive strain injury (RSI)', tr: 'Tekrarlayan zorlanma yaralanması' },
    { en: 'Eye strain', tr: 'Göz yorgunluğu' },
    { en: 'Headache', tr: 'Baş ağrısı' },
    { en: 'Posture', tr: 'Duruş / oturuş' },
    { en: 'Glare', tr: 'Parlama / yansıma' },
    { en: 'Ergonomic', tr: 'Ergonomik' },
    { en: 'Adjustable chair', tr: 'Ayarlanabilir sandalye' },
    { en: 'Prevention', tr: 'Önleme' },
  ],
}
