export type Language = 'en' | 'mk' | 'sr';
export const translations = {
  en: {
    nav: ['Menu', 'Our Story', 'Contact'], eyebrow: 'music • positive energy • friendship', heroTitle: 'Good music. Good company.', heroBody: 'Make your day better, come to Route86.', viewMenu: 'View menu', everyone: 'A place for everybody', everyoneBody: 'Families, bikers and young people — rock, conversation and positive energy.',
    menuTitle: 'The menu', menuIntro: 'Something for every part of the day.', item: 'Drinks', storyLabel: 'The Route86 story', storyTitle: 'Made for the ride.', storyIntro: 'For bikers, families, young people and everyone who comes for the music and stays for the energy.', storyLabel2: 'A place with a pulse', storyHeading: 'Every wall has a story.', storyBody: 'Route86 is a local cafe and biker bar with an open invitation. It is a place for coffee in the morning, drinks with friends and rock’n’roll when the night gets going.', gallery: 'Inside Route86', contactLabel: 'Come say hello', contactTitle: 'Find your route.', contactBody: 'Route86 Biker Bar and Cafe in Kumanovo.', hours: 'Working hours', location: 'Location', map: 'Explore Kumanovo on the map', rights: 'All rights reserved.', motto: 'Come, enjoy, drink, leave positive.', next: 'Next category', previous: 'Previous category'
  },
  mk: {
    nav: ['Мени', 'Нашата приказна', 'Контакт'], eyebrow: 'музика • позитивна енергија • пријателство', heroTitle: 'Добра музика. Добро друштво.', heroBody: 'Разубави си го денот, дојди во Route86.', viewMenu: 'Погледни го менито', everyone: 'Место за секого', everyoneBody: 'Семејства, моторџии и млади — рок, разговор и позитивна енергија.',
    menuTitle: 'Мени', menuIntro: 'Нешто за секој дел од денот.', item: 'Пијалаци', storyLabel: 'Приказната на Route86', storyTitle: 'Создаден за патот.', storyIntro: 'За моторџии, семејства, млади и сите што доаѓаат поради музиката, а остануваат поради енергијата.', storyLabel2: 'Место со пулс', storyHeading: 'Секој ѕид има приказна.', storyBody: 'Route86 е локално кафуле и бајкер бар со отворена покана. Место за утринско кафе, пијалак со пријателите и рокенрол кога ќе почне ноќта.', gallery: 'Во Route86', contactLabel: 'Дојди да се поздравиме', contactTitle: 'Најди го својот пат.', contactBody: 'Route86 Biker Bar and Cafe во Куманово.', hours: 'Работно време', location: 'Локација', map: 'Погледни го Куманово на мапа', rights: 'Сите права се задржани.', motto: 'Дојди, уживај, напиј се, остави позитивна енергија.', next: 'Следна категорија', previous: 'Претходна категорија'
  },
  sr: {
    nav: ['Мени', 'Наша прича', 'Контакт'], eyebrow: 'музика • позитивна енергија • пријатељство', heroTitle: 'Добра музика. Добро друштво.', heroBody: 'Улепшај дан, дођи у Route86.', viewMenu: 'Погледај мени', everyone: 'Место за све', everyoneBody: 'Породице, бајкери и млади — рок, разговор и позитивна енергија.',
    menuTitle: 'Мени', menuIntro: 'Нешто за сваки део дана.', item: 'Пића', storyLabel: 'Прича Route86', storyTitle: 'Створен за вожњу.', storyIntro: 'За бајкере, породице, младе и све који долазе због музике, а остају због енергије.', storyLabel2: 'Место које живи', storyHeading: 'Сваки зид има причу.', storyBody: 'Route86 је локални кафе и бајкер бар отворен за све. Место за јутарњу кафу, пиће с пријатељима и рокенрол кад ноћ почне.', gallery: 'У Route86', contactLabel: 'Сврати да се поздравимо', contactTitle: 'Пронађи свој пут.', contactBody: 'Route86 Biker Bar and Cafe у Куманову.', hours: 'Радно време', location: 'Локација', map: 'Погледај Куманово на мапи', rights: 'Сва права задржана.', motto: 'Дођи, уживај, попиј, остави позитивну енергију.', next: 'Следећа категорија', previous: 'Претходна категорија'
  }
} as const;
export type Copy = typeof translations.en;
export type MenuItem = { names: [string,string,string]; price: number };
export type Category = { names: [string,string,string]; items: MenuItem[] };
const menuNameCorrections: Record<string, string> = {
  espreso: 'Espresso', espeso: 'Espresso', 'small machiato': 'Small macchiato',
  machiato: 'Macchiato', 'late machiato': 'Latte macchiato',
  'Macedonia cafe': 'Macedonian coffee', schweppes: 'Schweppes',
  'schweppes tonic': 'Schweppes Tonic',
  'Coca Cola': 'Coca-Cola', 'Coca Cola Zero': 'Coca-Cola Zero',
  '7up': '7UP',
  'Next ( peach, forest, apple )': 'Next (Peach, Forest Fruit, Apple)',
  'freshly squeezed orange/lemon': 'Freshly squeezed orange/lemon',
  'espresso from 09:00 am is 12:00 pm': 'Espresso (09:00–12:00)',
  'cedevita with espresso': 'Cedevita with espresso',
  'Bira Moreti 04': 'Birra Moretti 0.4',
  'Haineken 0.25': 'Heineken 0.25', 'Haineken 0.4': 'Heineken 0.4',
  'Skopsko .5': 'Skopsko 0.5', 'Skopsko Smooth .33': 'Skopsko Smooth 0.33',
  'Skopsko Smooth .5': 'Skopsko Smooth 0.5',
  Carsberg: 'Carlsberg', Jemison: 'Jameson', Smirnof: 'Smirnoff',
  Finlandija: 'Finlandia', 'Johnie Wolker': 'Johnnie Walker',
  Jefermeister: 'Jägermeister', 'Gordons pink': "Gordon's Pink",
  Gordons: "Gordon's", absinth: 'Absinthe', 'Dzin Tonik': 'Gin & Tonic',
  Uzo: 'Ouzo', 'Knjaz Milosh': 'Knjaz Miloš',
  'еспесо': 'Еспресо', 'еспесо од 09:00 до 12:00': 'Еспресо (09:00–12:00)'
};
const formatMenuName = (name: string) => {
  const corrected = menuNameCorrections[name] ?? name.trim();
  return corrected.charAt(0).toLocaleUpperCase() + corrected.slice(1);
};
const item = (en:string,mk:string,sr:string,price:number):MenuItem => ({names:[en,mk,sr].map(formatMenuName) as [string,string,string],price});
const sourceCategories: Category[] = [
 {names:['Cafe','Кафе','Кафа'],items:[item('espreso','еспресо','еспесо',70),item('small machiato','мало макијато','мали макијато',70),item('machiato','макијато','макијато',80),item('late machiato','лате макијато','лате макијато',100),item('Americano','Американо','Американо',70),item('Cold Americano','Ладно американо','Хладни американо',70),item('Nescafe','Нескафе','Нескафе',100),item('Nescafe cold / frape','Ладно нескафе / фрапе','Хладни нескафе / фрапе',100),item('Macedonia cafe','Македонско кафе','Македонска кафа',70)]},
 {names:['Hot drinks','Топли пијалаци','Топли напици'],items:[item('Tea','Чај','Чај',70),item('Hot Chocolate','Топло чоколадо','Топла чоколада',120),item('Hot Chocolate with Plazma','Топло чоколадо со Плазма','Топла чоколада са Плазмом',150)]},
 {names:['Soda','Газирани пијалаци','Газирана пића'],items:[...['Coca Cola','Coca Cola Zero','Fanta','schweppes','schweppes tonic','Sprite','Gazoza','Pepsi','Mirinda Lemon','Mirinda Orange','7up'].map(n=>item(n,n,n,90))]},
 {names:['Juices','Сокови','Сокови'],items:[item('Next ( peach, forest, apple )','Next (праска, шумско овошје, јаболко)','Next (бресква, шумско воће, јабука)',100),item('freshly squeezed orange/lemon','Свежо цеден портокал/лимон','Свеже цеђена поморанџа/лимун',140),item('Cedevita','Цедевита','Цедевита',70),item('Red Bull','Red Bull','Red Bull',170)]},
 {names:['Water','Вода','Вода'],items:[item('Aqua Viva','Aqua Viva','Aqua Viva',60),item('Knjaz Milosh','Knjaz Milosh','Knjaz Milosh',70)]},
 {names:['Wine','Вино','Вино'],items:[item('Alexandria Black','Alexandria Black','Alexandria Black',200),item('Temjanika White','Temjanika White','Temjanika White',200)]},
 {names:['Promotion','Промоција','Промоција'],items:[item('espresso from 09:00 am is 12:00 pm','еспресо од 09:00 до 12:00','еспесо од 09:00 до 12:00',50),item('cedevita with espresso','цедевита со еспресо','цедевита са еспресом',100)]},
 {names:['Beers','Пива','Пива'],items:[item('Bira Moreti 04','Bira Moreti 04','Bira Moreti 04',170),item('Amstel 0.4','Amstel 0.4','Amstel 0.4',140),item('Haineken 0.25','Haineken 0.25','Haineken 0.25',130),item('Haineken 0.4','Haineken 0.4','Haineken 0.4',150),item('Skopsko 0.33','Skopsko 0.33','Skopsko 0.33',100),item('Skopsko .5','Skopsko .5','Skopsko .5',120),item('Skopsko Smooth .33','Skopsko Smooth .33','Skopsko Smooth .33',100),item('Skopsko Smooth .5','Skopsko Smooth .5','Skopsko Smooth .5',120),item('Zlaten Dab Green','Zlaten Dab Green','Zlaten Dab Green',130),item('Zlaten Dab Amber','Zlaten Dab Amber','Zlaten Dab Amber',140),item('Carsberg','Carsberg','Carsberg',140),item('Tuborg','Tuborg','Tuborg',130)]},
 {names:['Spirits & Liqueurs','Жестоки пијалаци и ликери','Жестока пића и ликери'],items:[item('Chivas','Chivas','Chivas',260),item('Jemison','Jemison','Jemison',200),item('Jack Daniels','Jack Daniels','Jack Daniels',200),item('Four Roses','Four Roses','Four Roses',200),item('Stock 84','Stock 84','Stock 84',100),item('Pelinkovec','Pelinkovec','Pelinkovec',90),item('Gold Pelin','Gold Pelin','Gold Pelin',90),item('Vinjak','Vinjak','Vinjak',100),item('Konjak','Konjak','Konjak',100),item('Uzo','Uzo','Uzo',120),item('Smirnof','Smirnof','Smirnof',120),item('Finlandija','Finlandija','Finlandija',120),item('SAX','SAX','SAX',120),item('Mendoza Tequila','Mendoza Tequila','Mendoza Tequila',90),item('Kumova','Kumova','Kumova',70),item('Martini','Martini','Martini',110),item('Johnie Wolker','Johnie Wolker','Johnie Wolker',150),item('Jefermeister','Jefermeister','Jefermeister',130),item('Gordons pink','Gordons pink','Gordons pink',120),item('Gordons','Gordons','Gordons',120),item('Beefeater','Beefeater','Beefeater',130),item('absinth','absinth','absinth',180),item('Dzin Tonik','Џин тоник','Џин тоник',180)]}
];
// Keep every product from the supplied menu; only the presentation order changes.
export const categories: Category[] = [0, 6, 1, 3, 2, 4, 5, 7, 8].map(index => sourceCategories[index]);
export const langIndex = (lang:Language) => ({en:0,mk:1,sr:2})[lang];
