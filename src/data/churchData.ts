import { Sermon, ChurchEvent, Ministry, Designation, CellGroup, ChoirVideo } from '../types';

export const CHURCH_INFO = {
  name: 'Africa Inland Church Nuru Kitale',
  shortName: 'AIC Nuru Kitale',
  tagline: 'A premier Christ-centered sanctuary in Trans-Nzoia County illuminating hearts with biblical truth, anointed praise, and transformative community impact.',
  motto: 'Let Your Light Shine • Arise, Shine, for Your Light Has Come (Matthew 5:14, 16)',
  location: 'AIC Nuru Cathedral Grounds, Kitale, Trans-Nzoia County, Kenya',
  locationDetails: '8 min from Kitale CBD along the main highway',
  phone: '+254 718 016 491',
  altPhone: '+254 718 016 491',
  whatsapp: '+254 718 016 491',
  whatsappRaw: '254718016491',
  email: 'jonahtarus20@gmail.com',
  financeEmail: 'jonahtarus20@gmail.com',
  pastoralEmail: 'jonahtarus20@gmail.com',
  logoUrl: '/assets/aistudio/download_33fcc604.png',
  youtubeChannel: 'https://www.youtube.com/@aicnurukitale-kenya68',
  youtubeChannelId: 'UCadTBLcGuCkIHHFL65PfJ5g',
  liveStreamEmbedUrl: 'https://www.youtube.com/embed/live_stream?channel=UCadTBLcGuCkIHHFL65PfJ5g',
  services: [
    { name: '1st Service (English Service)', time: '8:00 AM – 10:00 AM' },
    { name: '2nd Service (Kiswahili Service)', time: '10:30 AM – 1:00 PM' },
    { name: 'Sunday School (KAYO) & Teens', time: 'Sundays 8:00 AM & 10:30 AM' },
    { name: 'Midweek Prayer Meeting', time: 'Wednesdays: 5:00 PM – 6:30 PM' },
    { name: 'Youth Saturday Rally', time: 'Saturdays: 3:00 PM – 5:30 PM' }
  ],
  paybill: {
    kcb: { number: '247247', bank: 'Equity / KCB Kitale', accountDefault: 'AIC NURU [TITHE]' },
    equity: { number: '247247', bank: 'M-PESA Paybill', accountDefault: 'AIC NURU [TITHE]' }
  },
  till: {
    number: '8901234',
    name: 'AIC Nuru Kitale Development',
    description: '100% Directed to Sanctuary Projects'
  },
  bankDetails: {
    bankName: 'Kenya Commercial Bank (KCB)',
    branch: 'Kitale Main Branch',
    accountName: 'AIC NURU KITALE PARISH',
    accountNumber: '1122334455',
    swiftCode: 'KCBLKENX'
  }
};

export const CHOIR_VIDEOS: ChoirVideo[] = [
  {
    id: 'choir-mashujaa',
    youtubeId: 'uq-bPrSBWUQ',
    title: 'Mashujaa wa Yesu',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'The flagship title song celebrating the victory and unshakeable courage of believers through the blood of Jesus Christ. Performed by the AIC Nuru Gospel Singers in Kitale.',
    duration: '5:24',
    featured: true
  },
  {
    id: 'choir-tutashinda',
    youtubeId: '83S6rBA8B04',
    title: '1. Tutashinda',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Track 1 from the album: A triumphant declaration of Christian endurance and overcoming every obstacle through faith.',
    duration: '5:10'
  },
  {
    id: 'choir-amani',
    youtubeId: 'iVhZhELDQJ4',
    title: '2. Amani',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Track 2 from the album: Meditating on the peace of God (Amani ya Kristo) that surpasses all human understanding in our families and nation.',
    duration: '4:45'
  },
  {
    id: 'choir-matoleo',
    youtubeId: 'DsTjBBbF3Io',
    title: '3. Matoleo',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Track 3 from the album: A joyful harvest giving and thanksgiving song praising God for His bountiful provisions and honoring Him with firstfruits.',
    duration: '5:02'
  },
  {
    id: 'choir-huwezi',
    youtubeId: 'q6mQT9zo9uM',
    title: '4. Huwezi',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Track 4 from the album: Proclaiming the sovereignty and matchless power of God—nothing is impossible with our Lord.',
    duration: '5:38'
  },
  {
    id: 'choir-simama',
    youtubeId: 'q_U0awfjawg',
    title: 'Simama',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'An exhortation to stand firm in the gospel armor of God without swaying, anchored in the truth of Scripture.',
    duration: '4:52'
  },
  {
    id: 'choir-usirudi',
    youtubeId: 'jHP7xIsy3bc',
    title: 'Usirudi Nyuma',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'A poignant spiritual challenge urging believers to keep pressing toward the high mark of our heavenly calling in Christ Jesus.',
    duration: '5:15'
  },
  {
    id: 'choir-amesadiki',
    youtubeId: 'ugGnCP73y4E',
    title: 'Ni Nani Amesadiki',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Isaiah 53 reflection: “Who has believed our message and to whom has the arm of the Lord been revealed?” Meditating on Christ’s redemptive love.',
    duration: '5:50'
  },
  {
    id: 'choir-ndege',
    youtubeId: 'Rn-hq939yek',
    title: 'Ndege Wanaofanana',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Birds of a feather fly together—a cultural and scriptural allegory on unity, brotherhood, and harmony among God’s chosen children.',
    duration: '4:58'
  },
  {
    id: 'choir-maombi',
    youtubeId: 'K-iGY1X8yXU',
    title: 'Maombi',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'A deeply moving prayer anthem on the power of intercession, seeking God’s presence, and finding refuge at the mercy seat.',
    duration: '5:32'
  },
  {
    id: 'choir-majira',
    youtubeId: 'uvbED4K-WC4',
    title: 'Majira',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Recognizing the prophetic seasons and times of God: staying spiritually awake and ready for the Lord’s work.',
    duration: '4:40'
  },
  {
    id: 'choir-tunaye',
    youtubeId: 'YzIOnTc_SPg',
    title: 'Tunaye Asiyeshindwa',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: '“We have One who cannot be defeated!” High-energy praise worship magnifying the unmatched strength and dominion of Jesus.',
    duration: '5:18'
  },
  {
    id: 'choir-kumwimbia',
    youtubeId: 'HcFlT4U7hHo',
    title: '10. Kumwimbia Bwana',
    album: 'Mashujaa wa Yesu Album',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Track 10 from the album: Coming before God with jubilant singing and gladness, giving Him all honor and adoration.',
    duration: '5:05'
  },
  {
    id: 'choir-launch',
    youtubeId: '0B1ELQptY1s',
    title: 'Album Launch Live Celebration',
    album: 'Special Event Recording',
    artist: 'AIC Nuru Gospel Singers, Kitale',
    description: 'Special celebration and live concert from the official album launch held at AIC Nuru Kitale Sanctuary on 3rd December 2023.',
    duration: '12:45'
  },
  {
    id: 'choir-msalaba',
    youtubeId: 'Zizzwv7E67I',
    title: 'Tazama Msalaba Wake Yesu',
    album: 'Sanctuary Hymns Vol. 1',
    artist: 'AIC Nuru Choir, Kitale',
    description: 'A reverent four-part choral arrangement of the beloved Cross of Christ hymn performed by the AIC Nuru mass choir.',
    duration: '6:12'
  }
];

export const SUNDAY_LIVE_STREAM_SERMON: Sermon = {
  id: 'sermon-live',
  title: 'AIC Nuru Kitale Sunday Live Stream Broadcast',
  speaker: 'Bishop Dr. Benjamin Tarus & Pastoral Council',
  speakerRole: 'Presiding Bishop & Ministers • Main Cathedral Pulpit',
  date: 'Live Every Sunday • 8:00 AM & 10:30 AM',
  scripture: 'Matthew 5:14-16 • Hebrews 10:25',
  duration: 'Live Broadcast',
  category: 'sunday',
  series: 'AIC Nuru Sunday Live',
  seriesPart: 'Live Broadcast',
  youtubeId: 'lgy7cLRN1mw',
  isLive: true,
  thumbnail: 'https://img.youtube.com/vi/lgy7cLRN1mw/hqdefault.jpg',
  description: 'Join AIC Nuru Kitale live from our main sanctuary every Sunday! First service (English) begins at 8:00 AM and second service (Kiswahili) at 10:30 AM. Experience anointed praise, powerful choral ministry, and life-changing biblical exposition.',
  keyPoints: [
    'Experience the living presence of God and communion with believers.',
    'Anointed worship led by the AIC Nuru Gospel Singers and choir ministry.',
    'Timely, prophetic preaching grounded in God’s holy and infallible Word.'
  ],
  excerpt: '“Let your light shine before men, that they may see your good works and glorify your Father in heaven.”',
  notesAvailable: true
};

export const checkIsSundayServiceLive = (): boolean => {
  try {
    const now = new Date();
    // Convert to Kenya/East Africa Time (UTC+3)
    const utcHours = now.getUTCHours();
    const eatHours = (utcHours + 3) % 24;
    const utcDay = now.getUTCDay();
    const eatDay = (utcHours + 3 >= 24) ? (utcDay + 1) % 7 : utcDay;
    // Sunday is 0. Services run from 08:00 AM to 13:00 (1:00 PM) EAT
    return eatDay === 0 && eatHours >= 8 && eatHours < 13;
  } catch {
    return false;
  }
};

export const SERMONS_DATA: Sermon[] = [
  {
    id: 'sermon-fighting-faith',
    title: 'Fighting for Our Faith',
    speaker: 'Bishop Dr. Benjamin Tarus',
    speakerRole: 'Bishop & Senior Minister • AIC Nuru Kitale',
    date: 'Sunday Service • July 9, 2023',
    scripture: '1 Timothy 6:12 • Jude 1:3',
    duration: '52 mins',
    category: 'series',
    series: 'Faith & Victory',
    seriesPart: 'Part 1',
    youtubeId: 'dU_f9IMMljs',
    thumbnail: 'https://img.youtube.com/vi/dU_f9IMMljs/hqdefault.jpg',
    description: 'Bishop Dr. Benjamin Tarus preaches a foundational sermon at AIC Nuru Kitale on contending earnestly for the faith once delivered to the saints. In an era of compromise, believers must stand unyielding upon Christ the solid Rock.',
    keyPoints: [
      'Contending earnestly for sound doctrine and godly holiness.',
      'Taking up the shield of faith to extinguish every flaming arrow of the enemy.',
      'Steadfast perseverance in spiritual warfare and personal devotion.'
    ],
    excerpt: '“Fight the good fight of the faith. Lay hold on eternal life to which you were also called. AIC Nuru Kitale will remain an unshakeable pillar of truth!”',
    notesAvailable: true
  },
  {
    id: 'sermon-foundational-faith',
    title: 'Foundational Faith',
    speaker: 'Rev. Harrison Kimani',
    speakerRole: 'Resident Minister • AIC Nuru Kitale',
    date: 'Sunday Service • June 25, 2023',
    scripture: '1 Corinthians 3:11 • Hebrews 11:1-6',
    duration: '49 mins',
    category: 'series',
    series: 'Faith & Victory',
    seriesPart: 'Part 2',
    youtubeId: 'XZCzgGw_0A4',
    thumbnail: 'https://img.youtube.com/vi/XZCzgGw_0A4/hqdefault.jpg',
    description: 'Rev. Harrison Kimani delivers a masterclass sermon on laying Christ as the unshakable foundation of our personal lives, marriages, careers, and spiritual walk.',
    keyPoints: [
      'No other foundation can anyone lay than that which is laid in Jesus Christ.',
      'Building with gold, silver, and precious stones that withstand trials of fire.',
      'Faith that pleases God and receives divine reward.'
    ],
    excerpt: '“When the winds blow and the floods rise, only that which is built upon the Rock will remain standing.”',
    notesAvailable: true
  },
  {
    id: 'sermon-sowing-reaping',
    title: 'Sowing and Reaping',
    speaker: 'Rev. Samuel Moso',
    speakerRole: 'Minister • AIC Nuru Kitale',
    date: 'Sunday Service • August 28, 2023',
    scripture: 'Galatians 6:7-9 • 2 Corinthians 9:6-8',
    duration: '46 mins',
    category: 'sunday',
    series: 'Kingdom Stewardship',
    seriesPart: 'Part 1',
    youtubeId: 'psrcxqM4yls',
    thumbnail: 'https://img.youtube.com/vi/psrcxqM4yls/hqdefault.jpg',
    description: 'Rev. Samuel Moso unpacks the immutable spiritual law of sowing and reaping, encouraging the church to sow seeds of righteousness, generous giving, and persistent faith.',
    keyPoints: [
      'God is not mocked: A man reaps what he sows.',
      'Sowing to the Spirit produces eternal life and abundant joy.',
      'Do not grow weary in well-doing; in due season you will reap if you do not faint.'
    ],
    excerpt: '“Every prayer you utter, every sacrifice you make, and every act of love you sow is recorded in heaven. Your due season of harvest is assured!”',
    notesAvailable: true
  },
  {
    id: 'sermon-power-of-mercy',
    title: 'The Power of Mercy (The Mercies of God)',
    speaker: 'Rev. Samuel Moso',
    speakerRole: 'Minister • AIC Nuru Kitale',
    date: 'Sunday Service • July 30, 2023',
    scripture: 'Lamentations 3:22-23 • Ephesians 2:4-5',
    duration: '50 mins',
    category: 'sunday',
    series: 'Grace & Mercy',
    seriesPart: 'Part 1',
    youtubeId: '3GxE2t5vEqI',
    thumbnail: 'https://img.youtube.com/vi/3GxE2t5vEqI/hqdefault.jpg',
    description: 'A compassionate sermon on the abundant mercies of our God that are renewed every morning, restoring the broken and lifting the fallen.',
    keyPoints: [
      'Because of the Lord’s great love we are not consumed.',
      'Mercy reaching us at our point of greatest weakness.',
      'Becoming vessels that reflect God’s mercy and reconciliation in Kitale.'
    ],
    excerpt: '“God does not treat us as our sins deserve. His mercy is greater than our past, and His compassions never fail.”',
    notesAvailable: true
  },
  {
    id: 'sermon-testing-faith',
    title: 'Testing of Our Faith',
    speaker: 'Rev. Harrison Kimani',
    speakerRole: 'Resident Minister • AIC Nuru Kitale',
    date: 'Sunday Service • July 16, 2023',
    scripture: 'James 1:2-4 • 1 Peter 1:6-7',
    duration: '48 mins',
    category: 'series',
    series: 'Faith & Victory',
    seriesPart: 'Part 3',
    youtubeId: 'E4dyXDjQ9a8',
    thumbnail: 'https://img.youtube.com/vi/E4dyXDjQ9a8/hqdefault.jpg',
    description: 'Rev. Harrison Kimani expounds on how fiery trials test the genuineness of our faith, producing perseverance, spiritual maturity, and unshakeable character.',
    keyPoints: [
      'Count it all joy when encountering trials of various kinds.',
      'The testing of your faith produces patience and spiritual endurance.',
      'Coming out of the furnace like refined gold that brings glory to Jesus.'
    ],
    excerpt: '“The fire will not consume you; it will only consume the cords that bind you. Trust God in the middle of the furnace.”',
    notesAvailable: true
  },
  {
    id: 'sermon-reaching-unreached',
    title: 'Reaching The Unreached with the Gospel',
    speaker: 'Rev. Samson Chesing',
    speakerRole: 'Missionary & Evangelist',
    date: 'Sunday Service • June 18, 2023',
    scripture: 'Matthew 28:18-20 • Romans 10:14-15',
    duration: '55 mins',
    category: 'guest',
    series: 'Missions & Evangelism',
    youtubeId: 'BudxT0RYlbA',
    thumbnail: 'https://img.youtube.com/vi/BudxT0RYlbA/hqdefault.jpg',
    description: 'Missionary Rev. Samson Chesing delivers a passionate clarion call to mobilize prayer, resources, and laborers to bring the Gospel to unreached frontier peoples.',
    keyPoints: [
      'The Great Commission is the heartbeat of Christ.',
      'How beautiful are the feet of them that preach the gospel of peace.',
      'The responsibility of AIC Nuru Kitale in regional and cross-cultural missions.'
    ],
    excerpt: '“We cannot remain silent while millions have never heard the name of Jesus once. Arise and send the light!”',
    notesAvailable: true
  },
  {
    id: 'sermon-seek-peace',
    title: 'Let Us Purpose to Seek Peace',
    speaker: 'Hon. Bishop Emeritus Jackson Kosgei',
    speakerRole: 'Guest Bishop & Minister • AIC Kenya',
    date: 'Special Sanctuary Ministry • AIC Nuru Kitale',
    scripture: 'Hebrews 12:14 • Matthew 5:9',
    duration: '58 mins',
    category: 'guest',
    series: 'Spiritual Unity & Peace',
    youtubeId: 'fp7aBS4kYVI',
    thumbnail: 'https://img.youtube.com/vi/fp7aBS4kYVI/hqdefault.jpg',
    description: 'Hon. Bishop Emeritus Jackson Kosgei ministers the Word of God at AIC Nuru Kitale, urging the congregation to be peacemakers and pillars of unity across church, family, and society.',
    keyPoints: [
      'Pursuing peace with all people and holiness without which no one will see God.',
      'The spiritual power of forgiveness and humble reconciliation.',
      'Preserving the unity of the Spirit in the bond of peace.'
    ],
    excerpt: '“Peace is not the absence of conflict; peace is the presence of Jesus Christ in the midst of trials. Purpose to seek peace.”',
    notesAvailable: true
  },
  {
    id: 'sermon-breakthrough-obedience',
    title: 'Having Breakthrough Through Obedience',
    speaker: 'Rev. Ezekiel Ndung\'u',
    speakerRole: 'Minister • AIC Nuru Kitale',
    date: 'Sunday Service Exhortation',
    scripture: 'Deuteronomy 28:1-14 • 1 Samuel 15:22',
    duration: '44 mins',
    category: 'sunday',
    series: 'Walking in Obedience',
    youtubeId: 'hNnryqH8OK4',
    thumbnail: 'https://img.youtube.com/vi/hNnryqH8OK4/hqdefault.jpg',
    description: 'Rev. Ezekiel Ndung\'u teaches on the direct connection between obedience to God’s voice and supernatural breakthrough in family, ministry, and workplace.',
    keyPoints: [
      'To obey is better than sacrifice in the sight of God.',
      'The blessings of obedience that pursue and overtake the faithful.',
      'Aligning our daily decisions with Scripture.'
    ],
    excerpt: '“When you obey God in the secret place, He rewards you openly in the public place.”',
    notesAvailable: true
  },
  {
    id: 'sermon-handle-pain',
    title: 'God Can Handle Your Pain',
    speaker: 'Pastor Nathan Rotich',
    speakerRole: 'Minister • AIC Nuru Kitale',
    date: 'Online Sunday Service',
    scripture: 'Psalm 34:18 • 2 Corinthians 1:3-4',
    duration: '41 mins',
    category: 'sunday',
    series: 'Hope & Healing',
    youtubeId: 'lM8M0exERI0',
    thumbnail: 'https://img.youtube.com/vi/lM8M0exERI0/hqdefault.jpg',
    description: 'Pastor Nathan Rotich brings comfort to the hurting, reminding us that God draws nearest when our hearts are broken and brings beauty from our ashes.',
    keyPoints: [
      'The Lord is near to those who have a broken heart.',
      'Surrendering unanswerable questions into the hands of a faithful Father.',
      'How God comforts us in all our affliction so we may comfort others.'
    ],
    excerpt: '“Your pain is not the end of your story. God is weaving redemption through your tears.”',
    notesAvailable: true
  },
  {
    id: 'sermon-victory-sin',
    title: 'Victory Over Sin',
    speaker: 'Pastor Ezekiel Ndung\'u',
    speakerRole: 'Minister • AIC Nuru Kitale',
    date: 'Sunday Service Message',
    scripture: 'Romans 6:11-14 • 1 John 5:4',
    duration: '47 mins',
    category: 'sunday',
    series: 'Christian Discipleship',
    youtubeId: 'DnUbzrdKycA',
    thumbnail: 'https://img.youtube.com/vi/DnUbzrdKycA/hqdefault.jpg',
    description: 'A liberating teaching on the believer’s complete authority over sin, temptation, and condemnation through the finished work of the Cross.',
    keyPoints: [
      'Reckoning yourself dead to sin but alive to God in Christ Jesus.',
      'Yielding our members as instruments of righteousness.',
      'Overcoming the world by the power of our faith in Jesus Christ.'
    ],
    excerpt: '“For sin shall not have dominion over you, for you are not under law but under grace!”',
    notesAvailable: true
  },
  {
    id: 'sermon-cathedral-service',
    title: 'AIC Nuru Sunday Cathedral Worship & Word Service',
    speaker: 'Pastoral Council & Ministry Team',
    speakerRole: 'Sanctuary Worship & Preaching • Kitale',
    date: 'Cathedral Service Archive',
    scripture: 'Psalm 100:1-5 • Colossians 3:16',
    duration: '1 hr 52 mins',
    category: 'sunday',
    series: 'Sunday Worship Broadcast',
    youtubeId: '0x7r5bn0Pog',
    thumbnail: 'https://img.youtube.com/vi/0x7r5bn0Pog/hqdefault.jpg',
    description: 'Complete recording of the Sunday service at AIC Nuru Kitale Cathedral grounds. Features praise and worship, congregational prayers, and scripture ministry.',
    keyPoints: [
      'Entering His gates with thanksgiving and His courts with praise.',
      'Congregational prayer and intercession for families and our nation Kenya.',
      'The proclamation of the transformative Gospel of Christ.'
    ],
    excerpt: '“Make a joyful shout to the Lord, all you lands! Serve the Lord with gladness; come before His presence with singing.”',
    notesAvailable: true
  }
];

export const EVENTS_DATA: ChurchEvent[] = [
  {
    id: 'event-flagship',
    title: 'AIC Nuru Annual End-of-Year Thanksgiving & Commissioning Conference',
    dateBadge: { day: '28', month: 'DEC', dayOfWeek: 'Thu - Sun', year: '2023' },
    time: '8:30 AM – 8:30 PM Daily',
    venue: 'Main Sanctuary & Amphitheatre • AIC Nuru Kitale',
    host: 'Rev. Samuel Adebayo & Pastoral Council',
    category: 'all',
    badgeText: 'Flagship Annual Gathering',
    description: 'Four transformational days of profound biblical teaching, round-the-clock intercession, youth breakout symposiums, and celebratory praise as we dedicate the coming year to our Lord Jesus Christ. Theme: “Rooted & Built Up in Him” (Colossians 2:7). Featuring Bishop Silas Yego, Rev. Dr. Joyce Chege, and Nuru Mass Choir.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjU-iaAXUnezI3CbSnv0nIXwyDbG5acGMaluYp5hUR9fN_5_QgXKpZ34XQu5HvJ0rWaxyftDiqBDYXjQMtE64S8X2ycd3CGGaBLd4Hyn1lTPDF6t4lDGjOO-4hXgxQi8K1eRlHFv4KCzrvo1PngoceQH2TZ_krkBXsPR5FKYDo4wWMuKU8fp1vjCxxiSeIUx9N7fZIH_h3CJcAyHiXgo9qreOqQyT3gjK3bWr7qZk',
    registrationOpen: true,
    registrationFee: 'Free (Registration Required)',
    featured: true
  },
  {
    id: 'event-kesha',
    title: 'Annual Youth Kesha & Worship Night: “Unshakable Faith”',
    dateBadge: { day: '24', month: 'NOV', dayOfWeek: 'Friday', year: '2023' },
    time: '8:00 PM – Dawn (6:00 AM)',
    venue: 'Main Sanctuary • AIC Nuru Kitale',
    host: 'Youth Pastor Dennis Kiprop & Guest Worship Ministers',
    category: 'kesha',
    badgeText: 'High School & Campus',
    description: 'A powerful overnight vigil of prayer, prophetic worship, and dynamic preaching centered on living without compromise in campus and high school environments. Transport provided for school hostels.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpWrENbyxtBcyb8oJKac7q-eAVW0DzaLA2_dCAMX1-u25M1Kumx2YVsZ8zeKiIh6zYBY7Jq-n8eQfI9A_qjm1DH8KqVtXCcxzguLBk25DUedYSU_2JvTn5uUlIClFf2Yu1LSL2V0QDmmIPxpAZJwVt1uur6u2pCCu0i_ikI2PcbvGSdWIJnUv87GsTkqrOkLRTW5FBpFpez7elkfl714Qk13f6doaeryfxXvMtzaY',
    registrationOpen: true,
    registrationFee: 'Free Admission'
  },
  {
    id: 'event-sports',
    title: 'Trans-Nzoia Youth Sports & Worship Gala',
    dateBadge: { day: '25', month: 'NOV', dayOfWeek: 'Saturday', year: '2023' },
    time: '10:00 AM – 4:00 PM',
    venue: 'Kitale Municipal Grounds (Near Showground)',
    host: 'Parish Sports & Evangelism Committee',
    category: 'youth',
    badgeText: 'Inter-Fellowship Sports',
    description: '7-a-side football tournaments, volleyball derbies, track games, spoken-word poetry showcase, followed by an open-air sunset gospel worship praise experience under the Kitale skies with 12 competing parish teams.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGw-X7i3lJNJJk2p6r7xV7hsoYR5h2dajksqiLs_fIbGLJV85XXRsqDSzEBbh8j6l8vr6JqsW5E9yXO2cwVcI3FH7-bwMuuD1acV_xJCcGDNvxr_D-rJOTJUk-2oQECO0lZw5SLAzFoffT25TrcocTILHRVmcu0uXz2M6GSDzAzfjqhnl59SH5EK9EOmpjolbjiMHsYc9cFQ4as7FYoSG6yy5AHvB7-H702wvzAcM',
    registrationOpen: true,
    registrationFee: 'Free'
  },
  {
    id: 'event-couples',
    title: 'Couples & Family Enrichment Breakfast',
    dateBadge: { day: '02', month: 'DEC', dayOfWeek: 'Saturday', year: '2023' },
    time: '8:30 AM – 12:00 PM',
    venue: 'Fellowship Hall • AIC Nuru Kitale',
    host: 'Elder & Mrs. David Rotich • Family Ministry',
    category: 'men',
    badgeText: 'Marriage & Family',
    description: 'Strengthening marital covenants through candid discussions on communication, family budgeting, managing in-law dynamics, and biblical parenting with catered hot Kenyan breakfast and mandazi.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0td1GoiIB3Oe9Pakm2tT-prarZHotVJzL0JmISMtxlNcOd5AtPUIr1EZjwRMygIq-qml9GRYNNVtxkKR4TPKOBRWey1sC4w0Nev-FKO8fhJeACbCkiOhP3-mqK-qJHOBMoz75SnAVVU5xICk5BTQMTEe4uC4ERLp2z4PPMsv5Ax9fRdCb7ngz_9vqutE8cwjHEZ5qOT28u3wASpKNovRbQ0CTeWpRsq65N0L4SoM',
    registrationOpen: true,
    registrationFee: 'KES 1,000 per Couple (Includes Catering)'
  },
  {
    id: 'event-outreach',
    title: 'Community Health & Medical Outreach Camp',
    dateBadge: { day: '09', month: 'DEC', dayOfWeek: 'Saturday', year: '2023' },
    time: '9:00 AM – 4:00 PM',
    venue: 'Kitale Municipal Grounds (Town Center)',
    host: 'Dorcas Medical Missionaries & Doctors Fellowship',
    category: 'outreach',
    badgeText: 'Community Care',
    description: 'Providing free medical checkups, blood sugar & pressure screenings, eye exams, medicine distribution, clothing donations, and sharing the good news of Jesus Christ with vulnerable families.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC17YGhfOE4MGqJ5ySST9Cgkd7yQyHLMUJcXlZVwNLSb3ouLU_WC5ZhZ2OFrq_Y_JIjT_hispKNYwloqqt7KUAVPbXjBcFlMHCMzb-W-mxGdHIBOXDO360VKh7vfeXePhIVt2uZ-vJ1FvlywnjbtRkyu0NaPvHwGN-8co_muYbsMaHYpaAmzxNu0PuEE-YnsXj1kzGMqZDxtTHplxIsn21vX59bXe49zX5dURIUJIY',
    registrationOpen: true,
    registrationFee: 'Free (Volunteers Welcome)'
  },
  {
    id: 'event-women',
    title: 'Women of Faith (Dorcas Fellowship) Year-End Banquet',
    dateBadge: { day: '16', month: 'DEC', dayOfWeek: 'Saturday', year: '2023' },
    time: '1:00 PM – 5:00 PM',
    venue: 'Fellowship Garden Canopy • AIC Nuru Kitale',
    host: 'Mama Grace Adebayo',
    category: 'women',
    badgeText: 'Mothers & Sisters',
    description: 'Celebrating a year of fruitful prayer, benevolence outreaches to widows, table banking savings milestones, and worship testimonies. Dress code: Elegant African print with a touch of gold.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAv_Oyo9s5Bqwf1O0DGBVRYjaRP4CklCH-G6RhRfVD-XXl_Pg2BdkHujJdA4NjWzRjjD6LTnWzA4ugn07znhrEHdwkAX4-rbU5F04sS_E4U1_FLC0XakAwZjz3dDdBQ3lcqdGjtKqw_jK3AI_TvIu6CZidW3HOVoUlmi5nME7uHCc8pcmJs3wQQvhmbsXgPEo3yIJ6rPLm4DJiBcpdApfpWWlyAdrHHpXYPTZ9VwiA',
    registrationOpen: true,
    registrationFee: 'KES 500'
  }
];

export const MINISTRIES_DATA: Ministry[] = [
  {
    id: 'min-children',
    name: 'Children’s Ministry & Awana Club',
    targetGroup: 'Toddlers to Age 12',
    meetingTime: 'Sundays at 10:45 AM',
    venue: 'Tumaini Children’s Wing',
    description: 'Nurturing young hearts with scripture memorization, joyful praise, biblical puppetry, and weekly Awana clubs led by certified Sunday school teachers in safe, well-equipped classrooms.',
    icon: 'child_care',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCehi7oM8eWTPrUDCLkiDuVml23FsWuFudfs0t-lnlqJxIMF1Ndf2tgrN4L1MPUihUeAPzA_-p9-VJx64eF-izNqI2OxCfJMAi_cNpETXZfdWYcLDarGtHSsJkjGurTLnCHH4mQVelWNrpl1-ya1VOO-t52_XK4fYSmsKFXSXa_qEBHqwC1ky3QQUKaqgA8ZedVJIlSe3DyumyTqTmadiHGwz_rH_DssUAxKeH2CHY',
    leader: 'Teacher Mary Wekesa',
    keyActivities: ['Bible Story Puppetry', 'Awana Handbook Memorization', 'Annual Vacation Bible School', 'Children’s Choir Presentations']
  },
  {
    id: 'min-youth',
    name: 'Nuru Generation (Youth & Campus)',
    targetGroup: 'High School, University Students & Young Professionals',
    meetingTime: 'Saturdays at 4:00 PM & 1st Fridays Kesha',
    venue: 'Youth Hall & Amphitheatre',
    description: 'A vibrant, uncompromising generation living out kingdom values through dynamic praise, open discussions on mental health and career, retreats, sports, and creative arts.',
    icon: 'bolt',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpWrENbyxtBcyb8oJKac7q-eAVW0DzaLA2_dCAMX1-u25M1Kumx2YVsZ8zeKiIh6zYBY7Jq-n8eQfI9A_qjm1DH8KqVtXCcxzguLBk25DUedYSU_2JvTn5uUlIClFf2Yu1LSL2V0QDmmIPxpAZJwVt1uur6u2pCCu0i_ikI2PcbvGSdWIJnUv87GsTkqrOkLRTW5FBpFpez7elkfl714Qk13f6doaeryfxXvMtzaY',
    leader: 'Pastor Dennis Kiprop',
    keyActivities: ['Bi-weekly Campus Fellowships', 'Acoustic Worship Nights', 'Annual Mount Elgon Retreat', 'High School Mission Outreaches']
  },
  {
    id: 'min-women',
    name: 'Women of Faith (Dorcas Fellowship)',
    targetGroup: 'All Mothers, Single Ladies & Sisters',
    meetingTime: 'Tuesdays at 5:00 PM',
    venue: 'Sanctuary Chapel',
    description: 'Empowering godly women through intercessory prayer, widow visitation, hospital benevolence, micro-savings table banking, and warm hospitality for church ceremonies.',
    icon: 'volunteer_activism',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAv_Oyo9s5Bqwf1O0DGBVRYjaRP4CklCH-G6RhRfVD-XXl_Pg2BdkHujJdA4NjWzRjjD6LTnWzA4ugn07znhrEHdwkAX4-rbU5F04sS_E4U1_FLC0XakAwZjz3dDdBQ3lcqdGjtKqw_jK3AI_TvIu6CZidW3HOVoUlmi5nME7uHCc8pcmJs3wQQvhmbsXgPEo3yIJ6rPLm4DJiBcpdApfpWWlyAdrHHpXYPTZ9VwiA',
    leader: 'Mama Grace Adebayo',
    keyActivities: ['Weekly Intercession for Families', 'Hospital & Prison Visitations', 'Table Banking Financial Literacy', 'Annual Women’s Conference']
  },
  {
    id: 'min-men',
    name: 'Men of Honor Fellowship',
    targetGroup: 'Fathers, Husbands & Young Men',
    meetingTime: 'Monthly 2nd Saturday at 7:00 AM (Prayer Breakfast)',
    venue: 'Parish Boardroom & Fellowship Hall',
    description: 'Equipping men to lead their households in godliness, maintain uncompromised integrity in business and careers, and mentor young boys through the Rite of Passage Christian Program.',
    icon: 'shield',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3VAKaL97MOZ2z9p6lrKytpy8F2MKD8sQDllFHNiDsn-vUJb5rdV8gKxxXPR-7X5P1NrSHNU_53Pwj7ig9QmFwF6d6IUZ6SC1lxR4_16LZWssqL02XqRrXUuEKM-XScrFmxm9l-bo2jVphtkzDV7bh01PMmrHME8YAtg6anVUg7euEJe3x2PTd9yojWE5y6hS_zZFhSWHoeqJ8QpZratfX6Z4G1RibGUKJev4g2Ps',
    leader: 'Elder David Rotich',
    keyActivities: ['Monthly Men’s Prayer Breakfast', 'Boy-Child Mentorship (ROP)', 'Church Maintenance & Construction Days', 'Marketplace Leadership Seminars']
  },
  {
    id: 'min-worship',
    name: 'Worship & Creative Arts Ministry',
    targetGroup: 'Vocalists, Instrumentals & Technical Sound Engineers',
    meetingTime: 'Thursdays 5:30 PM & Saturdays 3:00 PM',
    venue: 'Main Choir Loft',
    description: 'Ushering the congregation into God’s reverent presence through authentic African choral harmonies, contemporary praise, band accompaniment, sound engineering, and livestream broadcasts.',
    icon: 'music_note',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9F6KqL5Ewkj1OHcYCaZeO6on1MNhqhObX-WCQ-1mrgoakvKM87ydR_YTgALRv-yDFGsWK1_ETzhU3g-qspP3KOModWbRa2V80q4gYx__vb4uDi4f69Vk04AYCoHQVfHfhfSWi-h6_cN7nWASEN8Sj0ph0yEs-M0_v_-43kaTWYEwJpeeT6v0enQxemyugKmz3H4sVUbIpJco1FaelThKaI5DhJTj9u2Vvr3JpDQw',
    leader: 'Music Director Caleb Wasike',
    keyActivities: ['Weekly Sunday Service Praise Leading', 'Easter & Christmas Cantatas', 'Audio/Visual Media Streaming', 'Instrument Training Workshops']
  }
];

export const GIVING_DESIGNATIONS: Designation[] = [
  {
    id: 'des-1',
    code: 'TITHE',
    name: 'Tithes & Firstfruits (Fungu la Kumi)',
    description: 'Honoring God with the tenth of salaries, farm harvests, business profits, and seasonal firstfruits.',
    icon: 'payments'
  },
  {
    id: 'des-2',
    code: 'OFFERING',
    name: 'Sunday Offering & Thanksgiving (Sadaka)',
    description: 'Weekly worship service offerings supporting pastoral upkeep, sanctuary operations, and hospitality.',
    icon: 'church'
  },
  {
    id: 'des-3',
    code: 'BUILDING',
    name: 'Sanctuary Expansion & Capital Project',
    description: 'Funding the ongoing Phase 2 Multipurpose Hall, Sunday School classrooms, and acoustic paving.',
    icon: 'foundation'
  },
  {
    id: 'des-4',
    code: 'MISSIONS',
    name: 'Rural Missions & Evangelism Outreach',
    description: 'Supporting church planters in Turkana, Mount Elgon slopes, and secondary school gospel missions.',
    icon: 'public'
  },
  {
    id: 'des-5',
    code: 'NEEDY',
    name: 'Benevolence & Widow Care Fund',
    description: 'Providing food hampers, orphan school uniforms, and emergency medical relief for vulnerable families.',
    icon: 'handshake'
  }
];

export const CELL_GROUPS_DATA: CellGroup[] = [
  {
    name: 'Tumaini Cell Fellowship',
    neighborhood: 'Milimani, Section 6 & Laini Moja',
    meetingDay: 'Every Thursday, 6:00 PM – 7:30 PM',
    leader: 'Elder & Mrs. Barasa',
    contact: '+254 718 016 491'
  },
  {
    name: 'Baraka Cell Fellowship',
    neighborhood: 'Kibomet, Shimo la Tewa & Bondeni',
    meetingDay: 'Every Thursday, 6:00 PM – 7:30 PM',
    leader: 'Deacon John Wanjala',
    contact: '+254 718 016 491'
  },
  {
    name: 'Amani Cell Fellowship',
    neighborhood: 'Mitume, Lessos & Matisi',
    meetingDay: 'Every Thursday, 6:00 PM – 7:30 PM',
    leader: 'Mrs. Florence Simiyu',
    contact: '+254 718 016 491'
  },
  {
    name: 'Neema Cell Fellowship',
    neighborhood: 'Bidii, Airstrip Area & Endebess Rd',
    meetingDay: 'Every Thursday, 6:00 PM – 7:30 PM',
    leader: 'Mr. & Mrs. Kiprotich',
    contact: '+254 718 016 491'
  }
];

export const PRESET_AMOUNTS = [200, 500, 1000, 2500, 5000, 10000];
