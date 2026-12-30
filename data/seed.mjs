export const seed = {
  settings: {
    name: 'Elgor Creative Hub', location: 'Libreville, Gabon',
    email: 'elgorbeatz1@gmail.com', phones: ['+241 77 33 48 71', '+241 74 22 07 54'],
    whatsapp: '24177334871', whatsappConfirmed: false, logo: '/branding/logo-white.webp', shareImage: '/media/studio-c.webp',
    heroImage: '/media/studio-c.webp', siteUrl: '',
    background:'#050609',surface:'#0c1420',panel:'#142033',textColor:'#f3f7ff',mutedColor:'#a6b4c5',accent:'#00d9ff',
    displayFont:'Barlow, Arial Narrow, Impact, sans-serif',bodyFont:'Manrope, Arial, sans-serif',
    artistCount:'25',seoDescription:'Collectif créatif à Libreville, Gabon. Musique, studio son, audiovisuel et médias.',
    tagline: 'L’univers de la création, du son et de l’image.',
    about: 'Elgor Creative Hub est un espace de création basé à Libreville, où la musique, le son, l’image et les médias se rencontrent. Le collectif réunit talents et savoir-faire pour donner vie à des projets créatifs à forte identité.',
    history: '', footer: 'Musique, image et médias. Un collectif créatif à Libreville, au Gabon.'
  },
  poles: [
    {slug:'production-musicale',name:'Production musicale',short:'De l’idée à la composition, le son prend forme.',members:['elgor-beatz'],image:'/media/studio.webp',activities:['Création de beats','Composition musicale','Direction artistique','Production musicale','Accompagnement de projets artistiques'],cta:'Parler de mon projet musical',active:true},
    {slug:'studio-son',name:'Studio son',short:'Une écoute précise, du mixage à la finition.',members:['h'],image:'/media/studio-c.webp',activities:['Ingénierie sonore','Mixage','Mastering','Traitement et finition audio'],cta:'Demander une prestation audio',active:true},
    {slug:'contenus-video',name:'Contenus vidéo',short:'Des images pensées pour chaque format.',members:['h','joymaker'],image:'/media/camera.webp',activities:['Production de contenus vidéo','Capsules audiovisuelles','Formats courts','Contenus pour les plateformes numériques','Montage audiovisuel'],cta:'Parler de mon projet vidéo',active:true},
    {slug:'media-communication',name:'Média & communication',short:'Une présence éditoriale qui porte les projets.',members:['joymaker'],image:'',activities:['Community management','Création de contenus','Communication digitale','Valorisation de l’image des projets et des marques'],cta:'Demander une collaboration média',active:true},
    {slug:'podcast-chroniques',name:'Podcast & chroniques',short:'Des conversations à écouter et à partager.',members:['joymaker','h'],image:'/media/micro.webp',activities:['Interviews','Émissions','Podcasts','Chroniques','Production de formats de discussion'],cta:'Proposer une collaboration podcast',active:true},
    {slug:'livestream',name:'Livestream',short:'Un futur espace de diffusion en direct.',members:[],image:'',activities:[],active:false},
    {slug:'lounge',name:'Lounge / espace de réflexion',short:'Un futur lieu de réflexion et d’échange entre créateurs.',members:[],image:'',activities:[],active:false}
  ],
  members: [
    {slug:'elgor-beatz',name:'Elgor Beatz',roles:['Production musicale'],skills:['Beats','Composition','Direction artistique'],image:'',bio:'',socials:[]},
    {slug:'h',name:'H',roles:['Studio son','Contenus vidéo','Podcast & chroniques'],skills:['Ingénierie sonore','Mixage','Mastering'],image:'/media/h2.webp',gallery:['/media/h1.webp','/media/h3.webp'],bio:'',socials:[]},
    {slug:'joymaker',name:'JoyMaker',roles:['Média & communication','Contenus vidéo','Podcast & chroniques'],skills:['Community management','Création de contenus'],image:'/media/j1.webp',gallery:['/media/j2.webp','/media/j3.webp'],bio:'',socials:[]}
  ],
  projects: [],
  collaborations: [],
  achievements: [
    {type:'Nomination',name:'Nigeria Arts & Excellence Awards',period:'2026',description:'Nomination dans la catégorie Best Producer and Sound Engineer.'},
    {type:'Formation',name:'Trace Academia',period:'',description:'Certification en montage vidéo.'},
    {type:'Formation',name:'Programme associé à l’UNESCO',period:'',description:'Formation communiquée par le collectif.'}
  ],
  events: [
    {name:'Miss University Gabon',period:'2025–2026',description:''},
    {name:'Miss Akaye Beach',period:'2025–2026',description:''},
    {name:'Miss Global Logistics Business',period:'2026',description:''}
  ],
  socialLinks: [
    {name:'YouTube',url:'https://youtube.com/@whinstonhw',enabled:true},
    {name:'Instagram',url:'https://www.instagram.com/hw_officiel/',enabled:true},
    {name:'TikTok',url:'https://www.tiktok.com/@hwofficiel',enabled:true},
    {name:'Facebook 1',url:'https://www.facebook.com/share/1Jku2DNugX/',enabled:true},
    {name:'Facebook 2',url:'https://www.facebook.com/share/1K2nBUyBNZ/',enabled:true},
    {name:'Pinterest',url:'https://pin.it/2hhjqqBP7',enabled:true},
    {name:'Snapchat',url:'https://snapchat.com/t/5FaeUFl4',enabled:true}
  ],
  socialContent: [], media: []
};
