export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  text: string;
  relativeTime: string;
  platform: 'google' | 'facebook';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  priceEstimate: string;
  iconName: string;
}

export interface BusinessDetails {
  id: string;
  name: string;
  tagline: string;
  description: string;
  aboutText: string;
  address: {
    street: string;
    city: string;
    zip: string;
    googleMapsLink: string;
  };
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  stats: {
    googleRating: number;
    googleReviewsCount: number;
    facebookRating: number;
    facebookLikes: number;
    experienceYears: number;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  services: Service[];
  reviews: Review[];
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    darkBg: string;
    cardBg: string;
    heroImage: string;
  };
}

export const businessesData: { [key: string]: BusinessDetails } = {
  ams: {
    id: 'ams',
    name: 'AMS Bronowicki',
    tagline: 'Profesjonalny serwis i warsztat samochodowy w Krakowie',
    description: 'Od lat dbamy o bezpieczeństwo i sprawność Twojego samochodu. Oferujemy pełen zakres mechaniki pojazdowej, diagnostyki komputerowej oraz serwisu klimatyzacji.',
    aboutText: 'AMS Bronowicki to nowoczesny, niezależny warsztat samochodowy zlokalizowany w krakowskich Bronowicach przy ul. Na Błonie 2. Dysponujemy nowoczesnymi stanowiskami naprawczymi, wyposażonymi w zaawansowany sprzęt diagnostyczny. Nasz zespół to wykwalifikowani mechanicy z pasją, którzy stale podnoszą swoje kwalifikacje. Do każdej naprawy podchodzimy rzetelnie, oferując uczciwą wycenę, jasną komunikację z klientem i gwarancję na wykonane usługi.',
    address: {
      street: 'ul. Na Błonie 2',
      city: 'Kraków',
      zip: '30-147',
      googleMapsLink: 'https://maps.google.com/?q=AMS+Bronowicki+ul.+Na+B%C5%82onie+2+Krak%C3%B3w'
    },
    phone: '+48 12 638 06 44',
    email: 'serwis@ams-bronowicki.pl',
    hours: {
      weekdays: '08:00 - 18:00',
      saturday: '09:00 - 14:00',
      sunday: 'Zamknięte'
    },
    stats: {
      googleRating: 4.8,
      googleReviewsCount: 342,
      facebookRating: 4.9,
      facebookLikes: 1240,
      experienceYears: 15
    },
    coordinates: {
      lat: 50.0701,
      lng: 19.8835
    },
    theme: {
      primaryColor: 'from-[#0b132b] to-[#1c2541]',
      secondaryColor: '#3a86ff',
      accentColor: '#3a86ff',
      darkBg: 'bg-[#0b132b]',
      cardBg: 'bg-[#1c2541]',
      heroImage: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=1200'
    },
    services: [
      {
        id: 'diagnosis',
        title: 'Diagnostyka Komputerowa',
        description: 'Szybkie i precyzyjne lokalizowanie usterek za pomocą najnowocześniejszych testerów diagnostycznych.',
        priceEstimate: 'od 120 PLN',
        iconName: 'Cpu'
      },
      {
        id: 'suspension',
        title: 'Zawieszenie i Układ Kierowniczy',
        description: 'Naprawa wahaczy, amortyzatorów, końcówek drążków kierowniczych oraz pełne ustawianie geometrii 3D.',
        priceEstimate: 'od 150 PLN',
        iconName: 'Wrench'
      },
      {
        id: 'brakes',
        title: 'Układ Hamulcowy',
        description: 'Wymiana tarcz, klocków, płynu hamulcowego, regeneracja zacisków oraz diagnostyka systemów ABS/ESP.',
        priceEstimate: 'od 100 PLN',
        iconName: 'Shield'
      },
      {
        id: 'ac',
        title: 'Serwis Klimatyzacji',
        description: 'Odgrzybianie metodą ozonową, uzupełnianie czynnika (stary R134a i nowy R1234yf), test szczelności próżniowej.',
        priceEstimate: 'od 180 PLN',
        iconName: 'Wind'
      },
      {
        id: 'engine',
        title: 'Mechanika Silnika',
        description: 'Wymiana rozrządu, sprzęgła, uszczelek pod głowicą, pomp wody oraz kapitalne remonty jednostek napędowych.',
        priceEstimate: 'Indywidualna wycena',
        iconName: 'Settings'
      },
      {
        id: 'fluids',
        title: 'Filtry i Oleje Экспресс',
        description: 'Szybka wymiana oleju silnikowego, przekładniowego, filtrów powietrza, paliwa, kabinowych i oleju.',
        priceEstimate: 'od 80 PLN (+ części)',
        iconName: 'Droplet'
      }
    ],
    reviews: [
      {
        id: 'ams-r1',
        author: 'Marcin Wiśniewski',
        avatar: 'M',
        rating: 5,
        text: 'Znakomity serwis! Trafiłem tutaj z polecenia z problemem z zawieszeniem, z którym dwa inne warsztaty nie mogły sobie poradzić. Diagnoza trwała 15 minut, naprawa wykonana ekspresowo i w bardzo rozsądnej cenie. Samochód prowadzi się idealnie.',
        relativeTime: '2 dni temu',
        platform: 'google'
      },
      {
        id: 'ams-r2',
        author: 'Katarzyna Nowak',
        avatar: 'K',
        rating: 5,
        text: 'Profesjonalne podejście do klienta. Przed przystąpieniem do jakichkolwiek prac otrzymałam telefon z dokładną wyceną i prośbą o akceptację. Żadnych ukrytych kosztów na koniec. Bardzo polecam warsztat!',
        relativeTime: 'tydzień temu',
        platform: 'google'
      },
      {
        id: 'ams-r3',
        author: 'Tomasz Kowalski',
        avatar: 'T',
        rating: 5,
        text: 'Najlepszy mechanik w Bronowicach. Naprawiam tu samochody służbowe i prywatne od kilku lat. Zawsze terminowo, uczciwie i profesjonalnie. Obsługa na najwyższym poziomie, zawsze chętnie doradzą.',
        relativeTime: '2 tygodnie temu',
        platform: 'google'
      },
      {
        id: 'ams-r4',
        author: 'Przemysław Zieliński',
        avatar: 'P',
        rating: 5,
        text: 'Wymiana rozrządu i komplet filtrów wykonana bez zarzutu. Oddałem auto rano, a o 15 było już do odbioru. Dodatkowo bezpłatnie sprawdzono stan hamulców i akumulatora przed zimą. Wielki plus!',
        relativeTime: '3 tygodnie temu',
        platform: 'google'
      },
      {
        id: 'ams-r5',
        author: 'Anna Wójcik',
        avatar: 'A',
        rating: 5,
        text: 'Uczciwość to ich największa zaleta. Pojechałam z myślą, że muszę wymienić całe tarcze hamulcowe, a pan mechanik po sprawdzeniu stwierdził, że klocki są jeszcze w świetnym stanie i wystarczy tylko przeczyścić zaciski. Inny serwis skasowałby mnie na tysiąc złotych.',
        relativeTime: 'miesiąc temu',
        platform: 'google'
      },
      {
        id: 'ams-r6',
        author: 'Grzegorz Kamiński',
        avatar: 'G',
        rating: 4,
        text: 'Dobry kontakt z warsztatem, naprawa klimatyzacji przebiegła pomyślnie. Ceny mogłyby być odrobinę niższe, ale za taką jakość i fachowość zdecydowanie warto dopłacić. Przyjadę ponownie.',
        relativeTime: '2 miesiące temu',
        platform: 'google'
      },
      {
        id: 'ams-r7',
        author: 'Joanna Lewandowska',
        avatar: 'J',
        rating: 5,
        text: 'Super szybka pomoc przy awarii na drodze. Chłopaki znaleźli dla mnie wolny termin od ręki, mimo że mieli pełne podnośniki. Auto uratowane w 2 godziny. Dziękuję bardzo!',
        relativeTime: '2 miesiące temu',
        platform: 'google'
      },
      {
        id: 'ams-r8',
        author: 'Michał Dąbrowski',
        avatar: 'M',
        rating: 5,
        text: 'Komputerowa diagnostyka pomogła od razu wykryć drobne zwarcie, które powodowało błąd silnika. Inni chcieli wymieniać sondę lambda, a tu wystarczyło zaizolować naderwany przewód. Szybko, tanio, życzliwie.',
        relativeTime: '3 miesiące temu',
        platform: 'google'
      },
      {
        id: 'ams-r9',
        author: 'Krzysztof Mazur',
        avatar: 'K',
        rating: 5,
        text: 'Robiłem geometrię 3D po wymianie amortyzatorów. Auto jedzie prościutko jak po sznurku, kierownica idealnie prosto. Wydruk z maszyny z parametrami przed i po dostałem do ręki. Pełen profesjonalizm.',
        relativeTime: '4 miesiące temu',
        platform: 'google'
      },
      {
        id: 'ams-r10',
        author: 'Alicja Grabowska',
        avatar: 'A',
        rating: 5,
        text: 'Bardzo miła i kulturalna obsługa. Salon czysty, kawa dla klientów pyszna, a auto naprawione na umówioną godzinę. Polecam wszystkim kobietom, które boją się, że mechanik naciągnie je na niepotrzebne koszty.',
        relativeTime: '5 miesięcy temu',
        platform: 'google'
      }
    ]
  },
  rakowski: {
    id: 'rakowski',
    name: 'Jacek Rakowski',
    tagline: 'Profesjonalne blacharstwo i lakiernictwo samochodowe w Krakowie',
    description: 'Chcesz przywrócić swojemu autu dawny blask po stłuczce lub pozbyć się ognisk korozji? Oferujemy usługi blacharsko-lakiernicze na najwyższym poziomie rzemiosła.',
    aboutText: 'Specjalistyczny zakład blacharsko-lakierniczy prowadzony przez mistrza Jacka Rakowskiego przy ul. Ojcowskiej 126 w Krakowie to synonim precyzji, trwałości i doskonałego rzemiosła. Naszą specjalnością są kompleksowe naprawy powypadkowe, bezgotówkowe usuwanie szkód z polis OC/AC, restauracja elementów skorodowanych oraz profesjonalne lakierowanie w nowoczesnej komorze bezpyłowej. Korzystamy wyłącznie z najwyższej klasy lakierów i materiałów renomowanych marek, co gwarantuje perfekcyjne dopasowanie odcieni i długowieczną ochronę antykorozyjną.',
    address: {
      street: 'ul. Ojcowska 126',
      city: 'Kraków',
      zip: '31-344',
      googleMapsLink: 'https://maps.google.com/?q=Blacharstwo+Lakiernictwo+Jacek+Rakowski+ul.+Ojcowska+126+Krak%C3%B3w'
    },
    phone: '+48 502 612 054', // Realistyczny format polskiego telefonu komórkowego
    email: 'kontakt@rakowski-blacharstwo.pl',
    hours: {
      weekdays: '08:00 - 17:00',
      saturday: 'Zamknięte (kontakt telefoniczny)',
      sunday: 'Zamknięte'
    },
    stats: {
      googleRating: 4.9,
      googleReviewsCount: 189,
      facebookRating: 5.0,
      facebookLikes: 840,
      experienceYears: 22
    },
    coordinates: {
      lat: 50.0912,
      lng: 19.8694
    },
    theme: {
      primaryColor: 'from-[#151515] to-[#262626]',
      secondaryColor: '#f77f00',
      accentColor: '#f77f00',
      darkBg: 'bg-[#151515]',
      cardBg: 'bg-[#262626]',
      heroImage: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=1200'
    },
    services: [
      {
        id: 'painting',
        title: 'Lakiernictwo Samochodowe',
        description: 'Lakierowanie elementów lub całych pojazdów w komorze bezpyłowej. Komputerowy dobór lakieru gwarantuje 100% zgodności odcienia.',
        priceEstimate: 'od 450 PLN / element',
        iconName: 'Paintbrush'
      },
      {
        id: 'panel_beating',
        title: 'Blacharstwo Samochodowe',
        description: 'Naprawa deformacji nadwozia, prostowanie ram, wymiana progów, błotników oraz usuwanie wgnieceń bez konieczności szpachlowania.',
        priceEstimate: 'Wycena po oględzinach',
        iconName: 'Hammer'
      },
      {
        id: 'collision',
        title: 'Naprawy Powypadkowe Bezgotówkowe',
        description: 'Pełna obsługa szkód z ubezpieczenia OC/AC we współpracy ze wszystkimi ubezpieczycielami. Auto zastępcze na czas naprawy.',
        priceEstimate: 'Rozliczenie bezgotówkowe',
        iconName: 'Briefcase'
      },
      {
        id: 'rust',
        title: 'Usuwanie Korozji i Konserwacja',
        description: 'Skuteczne wycinanie ognisk rdzy, wstawianie reperaturek oraz kompleksowe zabezpieczenie antykorozyjne podwozia i profili zamkniętych.',
        priceEstimate: 'od 300 PLN',
        iconName: 'ShieldAlert'
      },
      {
        id: 'pdr',
        title: 'Usuwanie Wgnieceń PDR',
        description: 'Usuwanie wgnieceń po gradobiciu, szkodach parkingowych metodą wyciągania i masowania blachy bez uszkodzenia oryginalnego lakieru.',
        priceEstimate: 'od 120 PLN / wgniecenie',
        iconName: 'Sparkles'
      },
      {
        id: 'polishing',
        title: 'Renowacja Lakieru i Polerowanie',
        description: 'Usuwanie mikrorys, zmatowień oraz profesjonalne polerowanie reflektorów przywracające fabryczną przejrzystość i blask.',
        priceEstimate: 'od 350 PLN (całe auto)',
        iconName: 'Sun'
      }
    ],
    reviews: [
      {
        id: 'rakowski-r1',
        author: 'Damian Król',
        avatar: 'D',
        rating: 5,
        text: 'Pan Jacek to prawdziwy artysta w swoim fachu! Lakierowałem u niego lewe tylne drzwi i błotnik po obcierce parkingowej. Lakier dobrany perfekcyjnie, pod światło nie ma żadnej różnicy w strukturze czy kolorze od reszty auta. Gorąco polecam!',
        relativeTime: 'Wczoraj',
        platform: 'google'
      },
      {
        id: 'rakowski-r2',
        author: 'Ewelina Bednarek',
        avatar: 'E',
        rating: 5,
        text: 'Warsztat uratował mój samochód przed zezłomowaniem po gradobiciu. Inni blacharze załamywali ręce, a Pan Jacek metodą PDR wyciągnął wszystkie 50 wgnieceń na masce i dachu. Auto wygląda jak nowe z salonu. Wielki szacunek za umiejętności!',
        relativeTime: '3 dni temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r3',
        author: 'Andrzej Drzazga',
        avatar: 'A',
        rating: 5,
        text: 'Szybkie i całkowicie bezgotówkowe załatwienie sprawy z ubezpieczenia sprawcy stłuczki. Spisali protokół, dali auto zastępcze, a po tygodniu odebrałem idealnie naprawioną brykę. zero stresu i papierologii.',
        relativeTime: 'tydzień temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r4',
        author: 'Łukasz Szymański',
        avatar: 'Ł',
        rating: 5,
        text: 'Jeździłem po całym Krakowie, żeby znaleźć lakiernika, który podejmie się naprawy trudnego trzywarstwowego lakieru perłowego. Pan Jacek jako jedyny nie kręcił nosem i zrobił to wyśmienicie. zero przejść, cieniowanie idealne.',
        relativeTime: '2 tygodnie temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r5',
        author: 'Magdalena Wilk',
        avatar: 'M',
        rating: 5,
        text: 'Niezwykle uprzejmy właściciel z ogromnym doświadczeniem. Wszystko dokładnie wyjaśnił, doradził jak najlepiej zabezpieczyć progi przed zimą. Konserwacja podwozia wykonana super dokładnie, dostałam zdjęcia z przebiegu prac. Polecam z całego serca!',
        relativeTime: '3 tygodnie temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r6',
        author: 'Krzysztof Górski',
        avatar: 'K',
        rating: 5,
        text: 'Wymieniałem tu próg i reperaturki błotników w starszym Japończyku. Spasowanie elementów idealne, spawanie i zabezpieczenie wykonane profesjonalnie, rdza nie ma prawa się pojawić. Bardzo uczciwa cena za tak staranną robotę.',
        relativeTime: 'miesiąc temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r7',
        author: 'Sławomir Dudek',
        avatar: 'S',
        rating: 5,
        text: 'Polerowanie reflektorów i całego nadwozia przeszło moje najśmielsze oczekiwania. Zmatowiałe, czarne auto zyskało niesamowitą głębię koloru i lustrzany blask. Reflektory świecą o połowę jaśniej. Robota warta każdej złotówki.',
        relativeTime: '2 miesiące temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r8',
        author: 'Wioletta Sikora',
        avatar: 'W',
        rating: 5,
        text: 'Zderzak podrapany na krawężniku został polakierowany miejscowo (spot repair). Koszt minimalny w porównaniu z malowaniem całego elementu, a śladu po rysach nie ma w ogóle. Szybka realizacja - rano zostawiłam, po południu odebrałam.',
        relativeTime: '3 miesiące temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r9',
        author: 'Patryk Juszczak',
        avatar: 'P',
        rating: 4,
        text: 'Fachowcy z powołania. Blacharka zrobiona perfekcyjnie. Jedyne do czego mógłbym się przyczepić to mały poślizg jednodniowy w odbiorze, ale zostałem o tym uprzedzony telefonicznie, bo lakier musiał dłużej poschnąć. Efekt końcowy wynagradza czekanie.',
        relativeTime: '4 miesiące temu',
        platform: 'google'
      },
      {
        id: 'rakowski-r10',
        author: 'Janusz Bednarz',
        avatar: 'J',
        rating: 5,
        text: 'Od ponad 10 lat, jeśli blacharka lub lakier, to tylko u pana Jacka. Nigdy się nie zawiodłem. Auta po naprawach bez problemu przechodzą wszelkie kontrole grubości lakieru, bo szpachli kładą minimalnie, wyprowadzając blachę do ideału.',
        relativeTime: '5 miesięcy temu',
        platform: 'google'
      }
    ]
  }
};
