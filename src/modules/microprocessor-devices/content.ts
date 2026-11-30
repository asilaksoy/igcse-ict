import type { ModuleContent } from '../../data/types'

export const microprocessorDevices: ModuleContent = {
  learn: [
    {
      id: 'what',
      title: { en: 'Microprocessor-controlled devices', tr: 'Mikroişlemci kontrollü cihazlar' },
      text: {
        tr: 'Mikroişlemci, bir cihazın içine yerleştirilmiş küçük bir işlemcidir. Cihazı izler ve kontrol eder. Akıllı cihazlar internete bağlanır ve çoğu zaman telefondaki bir uygulamayla uzaktan kontrol edilir.',
        en: 'A microprocessor is a small processor built into a device. It monitors and controls the device. Smart devices connect to the internet and can often be controlled remotely with an app on a phone.',
      },
      points: [
        { en: 'Home: washing machine, microwave, central heating, smart lights, security cameras, robot vacuum, smart fridge.', tr: 'Ev: çamaşır makinesi, mikrodalga fırın, merkezi ısıtma, akıllı lambalar, güvenlik kameraları, robot süpürge, akıllı buzdolabı.' },
        { en: 'Transport: traffic lights, car engine and brakes (ABS), parking sensors, GPS, autonomous vehicles.', tr: 'Ulaşım: trafik ışıkları, araç motoru ve frenleri (ABS), park sensörleri, GPS, otonom araçlar.' },
      ],
    },
    {
      id: 'home-pos',
      title: { en: 'In the home: positive effects', tr: 'Evde: olumlu etkiler' },
      text: { tr: 'Akıllı ev cihazları günlük hayatı kolaylaştırır.', en: 'Smart home devices make everyday life easier.' },
      points: [
        { en: 'Lifestyle and leisure: devices do housework, so people have more free time.', tr: 'Yaşam tarzı ve boş zaman: cihazlar ev işini yapar, insanların daha çok boş zamanı olur.' },
        { en: 'Devices can be controlled from anywhere, e.g. turning on the heating before you get home.', tr: 'Cihazlar her yerden kontrol edilir; ör. eve varmadan ısıtmayı açmak.' },
        { en: 'Security: cameras and alarms can be checked from a phone; energy can be saved.', tr: 'Güvenlik: kamera ve alarmlar telefondan izlenir; enerji tasarrufu yapılabilir.' },
      ],
    },
    {
      id: 'home-neg',
      title: { en: 'In the home: negative effects', tr: 'Evde: olumsuz etkiler' },
      text: { tr: 'Aynı cihazların bazı riskleri de vardır.', en: 'The same devices also bring some risks.' },
      points: [
        { en: 'Physical fitness: people may become less active.', tr: 'Fiziksel sağlık: insanlar daha az hareket edebilir.' },
        { en: 'Security of data: smart devices can be hacked and collect personal data.', tr: 'Veri güvenliği: akıllı cihazlar ele geçirilebilir ve kişisel veri toplar.' },
        { en: 'Social interaction: less face-to-face contact; people depend on technology.', tr: 'Sosyal etkileşim: yüz yüze iletişim azalır; insanlar teknolojiye bağımlı olur.' },
      ],
    },
    {
      id: 'transport',
      title: { en: 'In transport', tr: 'Ulaşımda' },
      text: {
        tr: 'Mikroişlemciler trafik ışıklarını, araç sistemlerini ve otonom (sürücüsüz) araçları kontrol eder. Otonom araçlar sensörler, kameralar ve GPS kullanarak kendi kendine yol alır.',
        en: 'Microprocessors control traffic lights, car systems and autonomous (self-driving) vehicles. Autonomous vehicles use sensors, cameras and GPS to drive themselves.',
      },
      points: [
        { en: '+ Safety: fewer human errors; sensors react faster than people.', tr: '+ Güvenlik: daha az insan hatası; sensörler insandan hızlı tepki verir.' },
        { en: '+ Smoother traffic, less fuel used; people who cannot drive can travel.', tr: '+ Daha akıcı trafik, daha az yakıt; araç kullanamayanlar da yolculuk edebilir.' },
        { en: '– Systems can be hacked; location data can be tracked.', tr: '– Sistemler ele geçirilebilir; konum verisi izlenebilir.' },
        { en: '– Software can fail; expensive; drivers may lose skills or jobs.', tr: '– Yazılım arızalanabilir; pahalıdır; sürücüler beceri veya iş kaybedebilir.' },
      ],
    },
  ],
  compare: {
    title: { en: 'Smart devices: home and transport', tr: 'Akıllı cihazlar: ev ve ulaşım' },
    columns: ['Home', 'Transport'],
    rows: [
      { label: { en: 'Examples', tr: 'Örnekler' }, cells: [{ en: 'Heating, lights, cameras', tr: 'Isıtma, lambalar, kameralar' }, { en: 'Traffic lights, self-driving cars', tr: 'Trafik ışıkları, sürücüsüz araçlar' }] },
      { label: { en: 'Main benefit', tr: 'Ana fayda' }, cells: [{ en: 'More free time, convenience', tr: 'Daha çok boş zaman, kolaylık' }, { en: 'Safety, smoother traffic', tr: 'Güvenlik, akıcı trafik' }] },
      { label: { en: 'Main risk', tr: 'Ana risk' }, cells: [{ en: 'Less exercise, less social contact', tr: 'Daha az hareket, daha az sosyal temas' }, { en: 'Software failure', tr: 'Yazılım arızası' }] },
      { label: { en: 'Data security', tr: 'Veri güvenliği' }, cells: [{ en: 'Devices can be hacked', tr: 'Cihazlar ele geçirilebilir' }, { en: 'Vehicles and location data can be hacked', tr: 'Araçlar ve konum verisi ele geçirilebilir' }] },
    ],
  },
  sort: {
    title: { en: 'Positive or negative effect?', tr: 'Olumlu mu, olumsuz mu?' },
    categories: [
      { id: 'pos', label: { en: 'Positive', tr: 'Olumlu' } },
      { id: 'neg', label: { en: 'Negative', tr: 'Olumsuz' } },
    ],
    items: [
      { id: '1', text: { en: 'More leisure time', tr: 'Daha çok boş zaman' }, cat: 'pos' },
      { id: '2', text: { en: 'Smart camera is hacked', tr: 'Akıllı kamera ele geçirilir' }, cat: 'neg' },
      { id: '3', text: { en: 'Car brakes faster than a person', tr: 'Araç insandan hızlı fren yapar' }, cat: 'pos' },
      { id: '4', text: { en: 'People exercise less', tr: 'İnsanlar daha az hareket eder' }, cat: 'neg' },
      { id: '5', text: { en: 'Heating turned on from a phone', tr: 'Isıtma telefondan açılır' }, cat: 'pos' },
      { id: '6', text: { en: 'Self-driving car software fails', tr: 'Sürücüsüz araç yazılımı arızalanır' }, cat: 'neg' },
    ],
  },
  match: [
    { id: 'micro', en: 'Microprocessor', tr: 'Mikroişlemci', desc: { en: 'Small processor inside a device', tr: 'Cihazın içindeki küçük işlemci' } },
    { id: 'smart', en: 'Smart device', tr: 'Akıllı cihaz', desc: { en: 'Connected device controlled by an app', tr: 'Uygulamayla kontrol edilen bağlı cihaz' } },
    { id: 'auto', en: 'Autonomous vehicle', tr: 'Otonom araç', desc: { en: 'Drives itself', tr: 'Kendi kendine gider' } },
    { id: 'remote', en: 'Remote control', tr: 'Uzaktan kontrol', desc: { en: 'Controlling from another place', tr: 'Başka bir yerden kontrol etmek' } },
    { id: 'leisure', en: 'Leisure time', tr: 'Boş zaman', desc: { en: 'Free time', tr: 'Serbest zaman' } },
    { id: 'hack', en: 'Hacking', tr: 'Bilgisayar korsanlığı', desc: { en: 'Getting into a system without permission', tr: 'Bir sisteme izinsiz girmek' } },
  ],
  scenarios: [
    {
      id: 's1',
      situation: { en: 'A family installs smart cameras and smart locks that can be controlled from their phones.', tr: 'Bir aile, telefonlarından kontrol edilebilen akıllı kameralar ve akıllı kilitler kuruyor.' },
      options: [
        { id: 'risk', label: { en: 'Main risk: hacking', tr: 'Ana risk: ele geçirilme' } },
        { id: 'fit', label: { en: 'Main risk: less exercise', tr: 'Ana risk: daha az hareket' } },
      ],
      answer: 'risk',
      reasons: [
        { en: 'Devices connected to the internet can be accessed by hackers, who could see the cameras or open the locks.', tr: 'İnternete bağlı cihazlara korsanlar erişebilir; kameraları görebilir veya kilitleri açabilirler.' },
        { en: 'Cameras make people walk less.', tr: 'Kameralar insanların daha az yürümesine yol açar.' },
        { en: 'Smart locks cannot be used remotely.', tr: 'Akıllı kilitler uzaktan kullanılamaz.' },
      ],
      correctReason: 0,
      explain: { en: 'Security of data is the main concern for connected security devices.', tr: 'Bağlı güvenlik cihazlarında asıl endişe veri güvenliğidir.' },
    },
    {
      id: 's2',
      situation: { en: 'A city wants to use autonomous buses. What is one benefit?', tr: 'Bir şehir otonom otobüs kullanmak istiyor. Bir faydası nedir?' },
      options: [
        { id: 'safety', label: { en: 'Fewer human errors', tr: 'Daha az insan hatası' } },
        { id: 'cheap', label: { en: 'Free to buy', tr: 'Satın alması ücretsiz' } },
      ],
      answer: 'safety',
      reasons: [
        { en: 'Sensors react quickly and the bus does not get tired or distracted.', tr: 'Sensörler hızlı tepki verir; otobüs yorulmaz veya dikkati dağılmaz.' },
        { en: 'Autonomous vehicles never need software.', tr: 'Otonom araçlar asla yazılıma ihtiyaç duymaz.' },
        { en: 'They cannot be hacked.', tr: 'Ele geçirilemezler.' },
      ],
      correctReason: 0,
      explain: { en: 'Transport safety can improve, although software failure and hacking are risks.', tr: 'Ulaşım güvenliği artabilir; ancak yazılım arızası ve ele geçirilme riskleri vardır.' },
    },
  ],
  check: [
    {
      kind: 'mcq',
      id: 'c1',
      prompt: { en: 'Which is a positive effect of smart devices in the home?', tr: 'Hangisi evdeki akıllı cihazların olumlu bir etkisidir?' },
      options: [
        { en: 'More leisure time', tr: 'Daha çok boş zaman' },
        { en: 'Less physical activity', tr: 'Daha az fiziksel hareket' },
        { en: 'Risk of hacking', tr: 'Ele geçirilme riski' },
      ],
      answer: 0,
      explain: { en: 'Devices do jobs for us, giving us more free time.', tr: 'Cihazlar işleri bizim yerimize yapar, daha çok boş zamanımız olur.' },
    },
    {
      kind: 'tf',
      id: 'c2',
      prompt: { en: 'Smart devices connected to the internet can never be hacked.', tr: 'İnternete bağlı akıllı cihazlar asla ele geçirilemez.' },
      answer: false,
      explain: { en: 'False. Security of data is a risk.', tr: 'Yanlış. Veri güvenliği bir risktir.' },
    },
    {
      kind: 'fill',
      id: 'c3',
      prompt: { en: 'A self-driving car is called an ___ vehicle.', tr: 'Sürücüsüz araca ___ araç denir.' },
      bank: ['autonomous', 'analogue', 'optical', 'manual'],
      answer: 'autonomous',
      explain: { en: 'Autonomous = self-driving.', tr: 'Otonom = sürücüsüz.' },
    },
    {
      kind: 'mcq',
      id: 'c4',
      prompt: { en: 'Which is a negative effect of microprocessors in transport?', tr: 'Hangisi ulaşımdaki mikroişlemcilerin olumsuz bir etkisidir?' },
      options: [
        { en: 'Smoother traffic', tr: 'Daha akıcı trafik' },
        { en: 'Software can fail', tr: 'Yazılım arızalanabilir' },
        { en: 'Faster reactions', tr: 'Daha hızlı tepki' },
      ],
      answer: 1,
      explain: { en: 'A software fault could cause an accident.', tr: 'Bir yazılım hatası kazaya yol açabilir.' },
    },
  ],
  exam: [
    {
      id: 'e1',
      command: 'Explain',
      marks: 4,
      prompt: { en: 'Explain the positive and negative effects of using smart devices to control devices in the home.', tr: 'Evdeki cihazları kontrol etmek için akıllı cihaz kullanmanın olumlu ve olumsuz etkilerini açıklayınız.' },
      points: [
        { point: { en: 'Positive: saves time / more leisure time.', tr: 'Olumlu: zaman kazandırır / daha çok boş zaman.' }, keywords: [['time'], ['leisure'], ['housework']] },
        { point: { en: 'Positive: control remotely / save energy / better home security.', tr: 'Olumlu: uzaktan kontrol / enerji tasarrufu / daha iyi ev güvenliği.' }, keywords: [['remote'], ['anywhere'], ['energy'], ['phone'], ['camera'], ['alarm']] },
        { point: { en: 'Negative: less exercise / unhealthy lifestyle.', tr: 'Olumsuz: daha az hareket / sağlıksız yaşam.' }, keywords: [['exercise'], ['fitness'], ['lazy'], ['active']] },
        { point: { en: 'Negative: hacking / personal data / less social interaction.', tr: 'Olumsuz: ele geçirilme / kişisel veri / daha az sosyal etkileşim.' }, keywords: [['hack'], ['data'], ['social'], ['privacy']] },
      ],
      model: {
        en: 'Smart devices do housework, so people have more leisure time, and devices such as heating can be controlled remotely. However, people may become less active, and the devices could be hacked and personal data stolen.',
        tr: 'Akıllı cihazlar ev işlerini yapar, bu yüzden insanların daha çok boş zamanı olur; ısıtma gibi cihazlar uzaktan kontrol edilebilir. Ancak insanlar daha az hareket edebilir, cihazlar ele geçirilebilir ve kişisel veriler çalınabilir.',
      },
    },
    {
      id: 'e2',
      command: 'Describe',
      marks: 2,
      prompt: { en: 'Describe one benefit and one drawback of autonomous vehicles.', tr: 'Otonom araçların bir faydasını ve bir sakıncasını açıklayınız.' },
      points: [
        { point: { en: 'Benefit: safer / fewer human errors / faster reactions / people who cannot drive can travel.', tr: 'Fayda: daha güvenli / daha az insan hatası / daha hızlı tepki / araç kullanamayanlar yolculuk edebilir.' }, keywords: [['safe'], ['error'], ['react'], ['cannot drive'], ['fuel']] },
        { point: { en: 'Drawback: software failure / hacking / expensive / job loss.', tr: 'Sakınca: yazılım arızası / ele geçirilme / pahalı / iş kaybı.' }, keywords: [['fail'], ['hack'], ['expensive'], ['cost'], ['job']] },
      ],
      model: { en: 'They can be safer because there are fewer human errors, but the software could fail or be hacked.', tr: 'İnsan hatası azaldığı için daha güvenli olabilirler, ancak yazılım arızalanabilir veya ele geçirilebilir.' },
    },
  ],
  vocab: [
    { en: 'Microprocessor', tr: 'Mikroişlemci' },
    { en: 'Smart device', tr: 'Akıllı cihaz' },
    { en: 'Monitor and control', tr: 'İzlemek ve kontrol etmek' },
    { en: 'Leisure time', tr: 'Boş zaman' },
    { en: 'Physical fitness', tr: 'Fiziksel sağlık / zindelik' },
    { en: 'Social interaction', tr: 'Sosyal etkileşim' },
    { en: 'Autonomous vehicle', tr: 'Otonom araç' },
    { en: 'Security of data', tr: 'Veri güvenliği' },
  ],
}
