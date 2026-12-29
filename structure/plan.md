### basic info

Route86 is local moto baker cafe and bar, but that doesn't mean only bakers go there. So they need a
website for showing digital menu but more to show people that they are open for everybody, you can drink, you can dance, you can sing if you want. 
The main problem is that this bar is not so rated and famous, but from my view is decent place where
you can chill, talk, get positive energy.

### for whoo
- is for family
- is for bakers
- is for young people
- for those who like good rock, ex-yu rock music, good energy and vibe.
 
### what need

Route86 need website or to say update on website.
As developer and desinger i come with next solution.

Going to use react, just because of reactive usable components and code structure.

For look of website we going to have 3 separeted pages
- Home, but linked as logo
- Menu
- Our story
- Contact
- Maybe in feature simple reservation.

Layout of pages:
- fallowing 8px grid system
- with margin of 100px between and gap 24
- static navigation from margin top 40px
- static footer from bottom 40px
- everything between navigation and footer would be site content
- no horizontal or vertical scroll

Navigation will include: 
- Logo
- Navbar with pages: Home but link is Logo, Menu, Contact
- Language switcher: Macedonian, English, Serbian maybe

#### Footer 

Footer will include
- copyright by Route86
- all rights reseved
- msg: come, enjoy, drink, leave positive
- i would not include copy of me
- working hours: from 09:00 to 24:00
- location: Kumanovo, Macedonia, do not include North or Republik, only Macedonia
- Socials: Instagram

#### Home page:
- Home page is page where visitor of site would find easely who are we or route86.
- Hero view is part of home page and is full width and height, position cover of video i render playing
in background, with lofy rock music something,
- Home hero contect centered need to have:
-- eye heading: music • positive energy • friendship
-- heading: Take break get beer
-- body: Make you day better, come to Route86.
-- btn view menu

#### Menu
Menu page need to display all drink categories.
Drink categories are: 
- Cafe:
 - espreso: 70den
 - small machiato: 70den
 - machiato: 80den
 - late machiato: 100den
 - Americano: 70den
 - Cold Americano: 70den
 - Nescafe : 100den
 - Nescafe cold / frape: 100den
 - Macedonia cafe: 70den
- Hot drinks
 - Tea 70 den
 - Hot Chocolate 120 den
 - Hot Chocolate with Plazma 150 den
- Soda
 - Coca Cola 90
 - Coca Cola Zero 90
 - Fanta 90
 - schweppes 90
 - schweppes tonic 90
 - Sprite 90
 - Gazoza 90
 - Pepsi 90
 - Mirinda Lemon 90
 - Mirinda Orange 90
 - 7up 90
- Juices
 - Next ( peach, forest, apple ) 100den
 - freshly squeezed orange/lemon 140den
 - Cedevita 70den
 - Red Bull 170den
- Water
 - Aqua Viva 60den
 - Knjaz Milosh 70 den
- Wine
 - Alexandria Black 200 den
 - Temjanika White 200 den
- Promotion
  - espresso from 09:00 am is 12:00 pm 50den
  - cedevita with espresso 100den
- Beers
 - Bira Moreti 04 170 den
 - Amstel 0.4 140 den
 - Haineken 0.25 130den
 - Haineken 0.4 150den
 - Skopsko 0.33 100den
 - Skopsko .5 120den
 - Skopsko Smooth .33 100den
 - Skopsko Smooth .5 120den
 - Zlaten Dab Green  130den
 - Zlaten Dab Amber 140 den
 - Carsberg 140 den
 - Tuborg 130 den
Spirits & Liqueurs
 - Chivas 260den
 - Jemison 200den
 - Jack Daniels 200den
 - Four Roses 200 den
 - Stock 84 100den
 - Pelinkovec 90den
 - Gold Pelin 90den
 - Vinjak 100den
 - Konjak 100de
 - Uzo 120den
 - Smirnof 120den
 - Finlandija 120den
 - SAX 120den
 - Mendoza Tequila 90
 - Kumova 70den
 - Martini 110den
 - Johnie Wolker 150den
 - Jefermeister 130den
 - Gordons pink 120 den
 - Gordons 120den
 - Beefeater 130den
 - absinth 180den
 - Dzin Tonik 180den

#### About page or our story page
Not to be touched, only layout to be imporoved based on desing

#### Contact page

Contact page is page where visitors of site can check information for Route86 baker bar and cafe like
where is located, working hours, map need to be shown, instagram @route86.kumanovo

#### What next:
- consistent desing system and comon sense
- consistent navigation and footer
- consistent bar colors: black, red, goldish
- consistent logo: logo-route86.png
- for our story page consisten layout and image gallery of bar
- loading animation
- micro motions and animation
- smooth navigation
- mobile frendly
- for hot fix using hotfix branch as "hotfix/:name" where name is name of hot fix error bug
- for bug fix using bugfix branch as "bugfix/:name" where name is name of bug fix, which bug is fixed where 
- for small changes use smallfix branch as "smallfix/:name" where name is name of small fix
- for development using dev branch 
- main branch is lates changes
- also need kind of branch for feature
- commits need to be meaningfull
- use media and refences for desing and cosistenty
- assets media folder is web assets folder storing local files
- react organization:
my-app/
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── index.html
│
├── src/
│   ├── assets/                  # Static assets
│   │   ├── images/
│   │   ├── fonts/
│   │   └── icons/
│   │
│   ├── components/               # Reusable, UI components
│   │   ├── common/               # Buttons, Inputs, Modals, etc.
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Button.module.css
│   │   │   │   ├── Button.test.jsx
│   │   │   │   └── index.js
│   │   │   └── Modal/
│   │   └── layout/               # Header, Footer, Sidebar, Navbar
│   │       ├── Header/
│   │       └── Footer/
│   │
│   ├── features/                 # Feature-based modules (recommended for scale)
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/         # API calls specific to auth
│   │   │   ├── authSlice.js      # Redux slice / Zustand store
│   │   │   └── index.js
│   │   ├── dashboard/
│   │   └── profile/
│   │
│   ├── pages/                    # Route-level components / views
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.module.css
│   │   ├── About/
│   │   └── NotFound/
│   │
│   ├── routes/                   # Routing configuration
│   │   ├── AppRoutes.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── hooks/                    # Global/shared custom hooks
│   │   ├── useAuth.js
│   │   ├── useDebounce.js
│   │   └── useFetch.js
│   │
│   ├── context/                  # React Context providers
│   │   ├── ThemeContext.jsx
│   │   └── AuthContext.jsx
│   │
│   ├── store/                    # Global state management (Redux/Zustand/Recoil)
│   │   ├── index.js
│   │   └── slices/
│   │
│   ├── services/                 # API/axios instances, external service logic
│   │   ├── api.js                # Axios instance/config
│   │   ├── authService.js
│   │   └── userService.js
│   │
│   ├── utils/                    # Helper/utility functions
│   │   ├── formatDate.js
│   │   ├── validators.js
│   │   └── constants.js
│   │
│   ├── types/                    # TypeScript types/interfaces (if using TS)
│   │   ├── user.types.ts
│   │   └── api.types.ts
│   │
│   ├── styles/                   # Global styles
│   │   ├── globals.css
│   │   ├── variables.css
│   │   └── theme.js              # If using styled-components/MUI theme
│   │
│   ├── config/                   # App-level configuration
│   │   ├── env.js
│   │   └── appConfig.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx                  # Entry point (Vite) / index.js (CRA)
│   └── index.css
│
├── tests/                        # Global/integration tests (if not colocated)
│
├── .env
├── .env.example
├── .eslintrc.cjs
├── .prettierrc
├── .gitignore
├── package.json
├── vite.config.js  (or webpack.config.js)
└── README.md

 - for evry task job fix minor hot or small to have evidence and overview report, for task to be done save it as task.name.md
