(function () {
  "use strict";
  var dictionaries = window.PortfolioTranslations;
  if (!dictionaries) return;

  var entries = [
    ["МС Метролоджи", "MS Metrology", "MS Metrology"],
    ["МС Метролоджи — юбилейный мерч · Фёдор Клушин", "MS Metrology — anniversary merchandise · Fedor Klushin", "MS Metrology — jubilarni promotivni proizvodi · Fjodor Klušin"],
    ["Мерч · дизайн и препресс", "Merchandise · design and prepress", "Promotivni proizvodi · dizajn i priprema za štampu"],
    ["Корпоративный мерч · 2026", "Corporate merchandise · 2026", "Korporativni promotivni proizvodi · 2026"],
    ["Разработал дизайн юбилейного мерча к 25-летию «МС Метролоджи». Адаптировал фирменный паттерн и графику измерений под четыре изделия: косметичку, ремувку, рюкзак и термокружку. Подготовил визуализации для согласования и векторные макеты нанесения.", "I designed merchandise for the 25th anniversary of MS Metrology. I adapted the brand pattern and measurement graphics for four items: a toiletry bag, a key strap, a backpack and a travel mug. I prepared mockups for review and vector artwork for production.", "Dizajnirao sam promotivne proizvode povodom 25 godina kompanije MS Metrology. Prilagodio sam brendirani dezen i grafiku merenja za četiri proizvoda: neseser, privezak, ranac i termo-šolju. Pripremio sam vizualizacije za odobrenje i vektorske fajlove za izradu."],
    ["Смотреть комплект", "View the collection", "Pogledaj komplet"],
    ["Графика измерений", "Measurement graphics", "Grafika merenja"],
    ["Взял за основу паттерн из брендбука и юбилейный знак «25». Для рюкзака использовал измерительную шкалу и знак допуска. Слоган «Мысли масштабно, действуй точно!» связал изделия между собой.", "I started with the brand pattern and the 25th anniversary mark. For the backpack I used a measuring scale and the tolerance symbol. The slogan “Think big, act precisely!” tied the items together.", "Polazište su bili brendirani dezen i jubilarni znak „25“. Na rancu sam upotrebio mernu skalu i simbol tolerancije. Slogan „Misli široko, deluj precizno!“ povezuje proizvode."],
    ["Юбилейный комплект", "Anniversary collection", "Jubilarni komplet"],
    ["Косметичка", "Toiletry bag", "Neseser"],
    ["Рюкзак", "Backpack", "Ranac"],
    ["Ремувка", "Key strap", "Privezak"],
    ["Термокружка Strada", "Strada travel mug", "Termo-šolja Strada"],
    ["На лицевой стороне — слоган и красный юбилейный знак. На обороте — паттерн с одним красным элементом.", "The slogan and red anniversary mark are on the front. The back carries the brand pattern with a single red accent.", "Na prednjoj strani su slogan i crveni jubilarni znak. Na poleđini je dezen sa jednim crvenim detaljem."],
    ["Над молнией — «7 раз измерь» и шкала. На кармане — знак ±, надпись «В допуске» и юбилейный знак на одной оси.", "“Measure seven times” and a scale sit above the zipper. The pocket aligns the ± symbol, “Within tolerance” and the anniversary mark.", "Iznad rajsferšlusa su „Izmeri sedam puta“ i skala. Na džepu su poravnati simbol ±, natpis „Unutar tolerancije“ i jubilarni znak."],
    ["Юбилейный знак на лицевой стороне и светлый слоган в две строки вдоль ремувки на обороте.", "The anniversary mark is on the front. The reverse carries the slogan in two light-coloured lines along the strap.", "Jubilarni znak je na prednjoj strani, a svetli slogan je na poleđini, u dva reda duž priveska."],
    ["Спереди — паттерн и слоган, сзади — «В допуске» и знак «25». Лицевую композицию опустил на 3,3 мм под зону нанесения.", "The pattern and slogan go on the front, with “Within tolerance” and the 25 mark on the back. I lowered the front artwork by 3.3 mm to fit the print area.", "Napred su dezen i slogan, a pozadi „Unutar tolerancije“ i znak „25“. Prednju kompoziciju sam spustio za 3,3 mm da stane u zonu štampe."],
    ["Подготовка к производству", "Production preparation", "Priprema za proizvodnju"],
    ["Зона нанесения 120 × 70 мм", "120 × 70 mm print area", "Zona štampe 120 × 70 mm"],
    ["Подогнал композицию косметички под границы технического шаблона и подготовил векторный макет для подрядчика.", "I fitted the toiletry bag artwork to the supplier’s template and prepared the vector file for production.", "Prilagodio sam kompoziciju nesesera granicama šablona i pripremio vektorski fajl za dobavljača."],
    ["Открыть лицевую сторону косметички", "Enlarge the front of the toiletry bag", "Uvećaj prednju stranu nesesera"],
    ["Открыть оборотную сторону косметички", "Enlarge the back of the toiletry bag", "Uvećaj poleđinu nesesera"],
    ["Открыть макет рюкзака", "Enlarge the backpack mockup", "Uvećaj prikaz ranca"],
    ["Открыть макет ремувки", "Enlarge the key strap mockup", "Uvećaj prikaz priveska"],
    ["Открыть макет термокружки", "Enlarge the travel mug mockup", "Uvećaj prikaz termo-šolje"],
    ["Открыть схему зоны нанесения", "Enlarge the print area diagram", "Uvećaj prikaz zone štampe"],
    ["Дизайн упаковки · некоммерческая концепция · 2026", "Packaging design · non-commercial concept · 2026", "Dizajn ambalaže · nekomercijalni koncept · 2026"]
  ];

  entries.forEach(function (entry) {
    dictionaries.en[entry[0]] = entry[1];
    dictionaries.sr[entry[0]] = entry[2];
  });
})();
