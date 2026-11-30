import type { Bi } from '../data/types'

/* ---------------- Smart Home Designer ---------------- */

export type RoomId = 'entrance' | 'living' | 'kitchen' | 'bedroom' | 'bathroom' | 'utility' | 'garden'

/** Floor plan in a 1000 × 640 coordinate space (shared by the on-screen plan and the PDF). */
export const ROOMS: { id: RoomId; name: Bi; x: number; y: number; w: number; h: number; outdoor?: boolean }[] = [
  { id: 'entrance', name: { en: 'Entrance', tr: 'Giriş' }, x: 40, y: 40, w: 200, h: 270 },
  { id: 'living', name: { en: 'Living Room', tr: 'Oturma Odası' }, x: 240, y: 40, w: 300, h: 270 },
  { id: 'kitchen', name: { en: 'Kitchen', tr: 'Mutfak' }, x: 540, y: 40, w: 220, h: 270 },
  { id: 'bedroom', name: { en: 'Bedroom', tr: 'Yatak Odası' }, x: 40, y: 310, w: 270, h: 290 },
  { id: 'bathroom', name: { en: 'Bathroom', tr: 'Banyo' }, x: 310, y: 310, w: 200, h: 290 },
  { id: 'utility', name: { en: 'Utility Room', tr: 'Kazan / Teknik Oda' }, x: 510, y: 310, w: 250, h: 290 },
  { id: 'garden', name: { en: 'Garden', tr: 'Bahçe' }, x: 790, y: 40, w: 180, h: 560, outdoor: true },
]

export const roomById = (id: RoomId) => ROOMS.find((r) => r.id === id)!

export type DeviceId = 'lighting' | 'heating' | 'camera' | 'fire' | 'gas' | 'lock' | 'irrigation' | 'meter' | 'motion' | 'window'

export interface DeviceType {
  id: DeviceId
  name: string
  tr: string
  /** short description shown in the library */
  about: Bi
  /** rooms where the device usually makes sense */
  rooms: RoomId[]
  /** gentle hint for the Input / Output fields (shown only when the students ask) */
  hint: Bi
  color: string
  /** 24×24 stroke icon path */
  icon: string
}

export const DEVICES: DeviceType[] = [
  {
    id: 'lighting', name: 'Smart Lighting', tr: 'Akıllı Aydınlatma', color: '#F5B83D',
    about: { en: 'Lights that switch on, off or dim automatically or from an app.', tr: 'Otomatik ya da uygulamayla açılıp kapanan, kısılabilen lambalar.' },
    rooms: ['entrance', 'living', 'kitchen', 'bedroom', 'bathroom', 'utility', 'garden'],
    hint: { en: 'Think about light sensors, motion sensors or a command from a phone.', tr: 'Işık sensörü, hareket sensörü veya telefondan gelen komutu düşün.' },
    icon: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
  },
  {
    id: 'heating', name: 'Automatic Heating System', tr: 'Otomatik Isıtma Sistemi', color: '#F87171',
    about: { en: 'Keeps rooms at the chosen temperature.', tr: 'Odaları seçilen sıcaklıkta tutar.' },
    rooms: ['living', 'bedroom', 'bathroom', 'utility', 'kitchen', 'entrance'],
    hint: { en: 'Think about a temperature sensor and what the system switches on or off.', tr: 'Sıcaklık sensörünü ve sistemin neyi açıp kapattığını düşün.' },
    icon: 'M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0zM12 9v7',
  },
  {
    id: 'camera', name: 'Smart Security Camera', tr: 'Akıllı Güvenlik Kamerası', color: '#60A5FA',
    about: { en: 'Records video and sends alerts to a phone.', tr: 'Video kaydeder ve telefona uyarı gönderir.' },
    rooms: ['entrance', 'garden', 'living'],
    hint: { en: 'Think about the camera itself and a motion sensor. What happens when it detects someone?', tr: 'Kamerayı ve hareket sensörünü düşün. Birini algıladığında ne olur?' },
    icon: 'M3 8h12v8H3zM15 11l6-3v8l-6-3',
  },
  {
    id: 'fire', name: 'Fire Alarm System', tr: 'Yangın Alarm Sistemi', color: '#FB923C',
    about: { en: 'Detects smoke or heat and warns everyone.', tr: 'Duman veya ısıyı algılar ve herkesi uyarır.' },
    rooms: ['kitchen', 'living', 'bedroom', 'entrance', 'utility'],
    hint: { en: 'Think about smoke and heat sensors. Who is warned, and how?', tr: 'Duman ve ısı sensörlerini düşün. Kim, nasıl uyarılır?' },
    icon: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 2 2 3 2 0-2 0-4 0-6z',
  },
  {
    id: 'gas', name: 'Gas Detection System', tr: 'Gaz Algılama Sistemi', color: '#A3E635',
    about: { en: 'Detects a gas leak and makes the home safe.', tr: 'Gaz kaçağını algılar ve evi güvenli hâle getirir.' },
    rooms: ['kitchen', 'utility'],
    hint: { en: 'Think about a gas sensor and actions such as an alarm or closing a valve.', tr: 'Gaz sensörünü ve alarm ya da vanayı kapatma gibi eylemleri düşün.' },
    icon: 'M8 21h8M10 21v-4M14 21v-4M7 17h10l-1-7H8zM12 10V6M9 4h6',
  },
  {
    id: 'lock', name: 'Smart Door Lock', tr: 'Akıllı Kapı Kilidi', color: '#22D3EE',
    about: { en: 'Locks and unlocks the door without a normal key.', tr: 'Kapıyı normal anahtar olmadan kilitler ve açar.' },
    rooms: ['entrance'],
    hint: { en: 'Think about how the person is identified: keypad, fingerprint, card or phone app.', tr: 'Kişinin nasıl tanındığını düşün: tuş takımı, parmak izi, kart veya telefon uygulaması.' },
    icon: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2',
  },
  {
    id: 'irrigation', name: 'Automatic Irrigation System', tr: 'Otomatik Sulama Sistemi', color: '#34D399',
    about: { en: 'Waters plants only when the soil is dry.', tr: 'Bitkileri yalnızca toprak kuruyken sular.' },
    rooms: ['garden'],
    hint: { en: 'Think about a moisture sensor and what opens the water supply.', tr: 'Nem sensörünü ve suyu neyin açtığını düşün.' },
    icon: 'M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z',
  },
  {
    id: 'meter', name: 'Smart Energy Meter', tr: 'Akıllı Enerji Sayacı', color: '#FACC15',
    about: { en: 'Shows how much electricity the home is using.', tr: 'Evin ne kadar elektrik kullandığını gösterir.' },
    rooms: ['utility', 'entrance', 'kitchen'],
    hint: { en: 'Think about what it measures and where the information is shown.', tr: 'Neyi ölçtüğünü ve bilginin nerede gösterildiğini düşün.' },
    icon: 'M13 3L5 14h6l-1 7 8-11h-6z',
  },
  {
    id: 'motion', name: 'Motion Detector', tr: 'Hareket Dedektörü', color: '#C084FC',
    about: { en: 'Detects movement in a room or outside.', tr: 'Odada veya dışarıda hareketi algılar.' },
    rooms: ['entrance', 'living', 'garden', 'kitchen', 'bedroom'],
    hint: { en: 'Think about an infrared (PIR) sensor. What could it switch on?', tr: 'Kızılötesi (PIR) sensörü düşün. Neyi çalıştırabilir?' },
    icon: 'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16',
  },
  {
    id: 'window', name: 'Smart Window System', tr: 'Akıllı Pencere Sistemi', color: '#93C5FD',
    about: { en: 'Opens and closes windows automatically.', tr: 'Pencereleri otomatik olarak açıp kapatır.' },
    rooms: ['living', 'bedroom', 'kitchen', 'bathroom'],
    hint: { en: 'Think about temperature, rain or humidity sensors and a motor (actuator).', tr: 'Sıcaklık, yağmur veya nem sensörlerini ve bir motoru (eyleyici) düşün.' },
    icon: 'M4 4h16v16H4zM12 4v16M4 12h16',
  },
]

export const deviceType = (id: DeviceId) => DEVICES.find((d) => d.id === id)!

export const MIN_DEVICES = 5

/** Positions of device markers inside a room, in plan coordinates. */
export function markerPositions(roomId: RoomId, count: number) {
  const r = roomById(roomId)
  const cols = r.w >= 250 ? 3 : 2
  const out: { x: number; y: number }[] = []
  for (let i = 0; i < count; i++) {
    const c = i % cols
    const row = Math.floor(i / cols)
    out.push({ x: r.x + (r.w / cols) * (c + 0.5), y: r.y + 95 + row * 70 })
  }
  return out
}

export const DEVICE_FIELDS: { key: 'input' | 'processing' | 'output' | 'advantages' | 'disadvantages'; label: string; tr: string; placeholder: Bi }[] = [
  { key: 'input', label: 'Input / Sensor', tr: 'Giriş / Sensör', placeholder: { en: 'Which sensor or input gives data to the device?', tr: 'Cihaza hangi sensör veya giriş veri veriyor?' } },
  { key: 'processing', label: 'Processing', tr: 'İşleme', placeholder: { en: 'What does the microprocessor do with the data? (e.g. compares it with a preset value)', tr: 'Mikroişlemci veriyle ne yapıyor? (ör. önceden ayarlanmış değerle karşılaştırır)' } },
  { key: 'output', label: 'Output / Action', tr: 'Çıkış / Eylem', placeholder: { en: 'What happens? Which actuator or output is used?', tr: 'Ne oluyor? Hangi eyleyici veya çıkış kullanılıyor?' } },
  { key: 'advantages', label: 'Advantages', tr: 'Avantajlar', placeholder: { en: 'How does it help the family?', tr: 'Aileye nasıl yardım ediyor?' } },
  { key: 'disadvantages', label: 'Disadvantages', tr: 'Dezavantajlar', placeholder: { en: 'What problems or risks could it cause?', tr: 'Hangi sorunlara veya risklere yol açabilir?' } },
]

export const HOME_QUESTIONS: { id: string; title: string; tr: string; prompt: Bi }[] = [
  {
    id: 'energy', title: 'Energy efficiency', tr: 'Enerji verimliliği',
    prompt: { en: 'Which devices in your design help to save energy? Explain how they do it.', tr: 'Tasarımındaki hangi cihazlar enerji tasarrufuna yardım ediyor? Nasıl yaptıklarını açıkla.' },
  },
  {
    id: 'safety', title: 'Safety and security', tr: 'Güvenlik',
    prompt: { en: 'How does your design protect the family and the home? Give examples from your devices.', tr: 'Tasarımın aileyi ve evi nasıl koruyor? Cihazlarından örnekler ver.' },
  },
  {
    id: 'privacy', title: 'Privacy risks', tr: 'Gizlilik riskleri',
    prompt: { en: 'What personal data could your smart home collect? Who might be able to see it?', tr: 'Akıllı evin hangi kişisel verileri toplayabilir? Bu verileri kimler görebilir?' },
  },
  {
    id: 'cyber', title: 'Cybersecurity', tr: 'Siber güvenlik',
    prompt: { en: 'What could happen if a hacker took control of your system? How would you reduce this risk?', tr: 'Bir saldırgan sistemini ele geçirirse ne olabilir? Bu riski nasıl azaltırsın?' },
  },
  {
    id: 'lifestyle', title: 'Lifestyle', tr: 'Yaşam tarzı',
    prompt: { en: 'How could living in this home affect the family’s leisure time, physical fitness and social interaction?', tr: 'Bu evde yaşamak ailenin boş zamanını, fiziksel sağlığını ve sosyal etkileşimini nasıl etkileyebilir?' },
  },
]

/* ---------------- Autonomous Vehicles Debate ---------------- */

export const DEBATE_QUESTION: Bi = { en: 'Are autonomous vehicles safer than human drivers?', tr: 'Otonom araçlar insan sürücülerden daha mı güvenli?' }

export type TopicId = 'road' | 'human' | 'failure' | 'privacy' | 'cyber' | 'traffic' | 'cost' | 'ethics'

export const TOPICS: { id: TopicId; name: string; tr: string; think: Bi }[] = [
  { id: 'road', name: 'Road Safety', tr: 'Yol güvenliği', think: { en: 'Would there be fewer accidents? Who is safer on the road?', tr: 'Kazalar azalır mı? Yolda kim daha güvenli?' } },
  { id: 'human', name: 'Human Error', tr: 'İnsan hatası', think: { en: 'Tiredness, distraction and slow reactions – compared with a machine.', tr: 'Yorgunluk, dikkat dağınıklığı ve yavaş tepki – bir makineyle karşılaştır.' } },
  { id: 'failure', name: 'System Failure', tr: 'Sistem arızası', think: { en: 'What happens if a sensor, camera or the software fails?', tr: 'Bir sensör, kamera veya yazılım arızalanırsa ne olur?' } },
  { id: 'privacy', name: 'Data Privacy', tr: 'Veri gizliliği', think: { en: 'Location and journey data: who collects it and who can see it?', tr: 'Konum ve yolculuk verileri: kim topluyor, kim görebiliyor?' } },
  { id: 'cyber', name: 'Cybersecurity', tr: 'Siber güvenlik', think: { en: 'Could a hacker take control of one car – or many cars?', tr: 'Bir saldırgan bir aracı – ya da çok sayıda aracı – ele geçirebilir mi?' } },
  { id: 'traffic', name: 'Traffic Efficiency', tr: 'Trafik verimliliği', think: { en: 'Smoother traffic, fewer traffic jams, less fuel?', tr: 'Daha akıcı trafik, daha az sıkışıklık, daha az yakıt?' } },
  { id: 'cost', name: 'Cost', tr: 'Maliyet', think: { en: 'Price of the vehicles, repairs and insurance; jobs of drivers.', tr: 'Araçların, onarımın ve sigortanın fiyatı; sürücülerin işleri.' } },
  { id: 'ethics', name: 'Ethical Decisions', tr: 'Etik kararlar', think: { en: 'In an accident that cannot be avoided, who decides? Who is responsible?', tr: 'Önlenemeyen bir kazada kim karar verir? Sorumlu kim olur?' } },
]

export const topicById = (id: TopicId) => TOPICS.find((t) => t.id === id)!

export const MIN_ARGUMENTS = 4
export const MIN_RESPONSES = 2

export const FINAL_QUESTIONS: { id: 'strongestFor' | 'strongestAgainst' | 'conclusion' | 'changes'; title: string; tr: string; prompt: Bi }[] = [
  { id: 'strongestFor', title: 'Strongest FOR argument', tr: 'En güçlü LEHTE argüman', prompt: { en: 'Which FOR argument was the strongest? Why?', tr: 'Hangi lehte argüman en güçlüydü? Neden?' } },
  { id: 'strongestAgainst', title: 'Strongest AGAINST argument', tr: 'En güçlü ALEYHTE argüman', prompt: { en: 'Which AGAINST argument was the strongest? Why?', tr: 'Hangi aleyhte argüman en güçlüydü? Neden?' } },
  { id: 'conclusion', title: 'Our conclusion', tr: 'Ortak sonucumuz', prompt: { en: 'Explain your joint answer to the debate question with reasons.', tr: 'Münazara sorusuna ortak cevabınızı gerekçeleriyle açıklayın.' } },
  { id: 'changes', title: 'What needs to change?', tr: 'Neyin değişmesi gerekiyor?', prompt: { en: 'What would need to change before autonomous vehicles could be used everywhere?', tr: 'Otonom araçların her yerde kullanılabilmesi için neyin değişmesi gerekir?' } },
]

export const VERDICTS: { id: 'safer' | 'notSafer' | 'depends'; en: string; tr: string }[] = [
  { id: 'safer', en: 'Yes – they are safer', tr: 'Evet – daha güvenliler' },
  { id: 'notSafer', en: 'No – they are not safer', tr: 'Hayır – daha güvenli değiller' },
  { id: 'depends', en: 'It depends', tr: 'Duruma bağlı' },
]

/** Minimum characters for a written answer to count as done. */
export const MIN_TEXT = 15
