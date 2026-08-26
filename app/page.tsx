"use client";

import { useEffect, useMemo, useState } from "react";

type Level = "grunnur" | "framhald";

type Lesson = {
  id: number;
  title: string;
  kicker: string;
  level: Level;
  minutes: number;
  intro: string;
  takeaways: string[];
  prompt: string;
  exercise: string;
  visual?: "strengths" | "workflow" | "anatomy" | "verify" | "safety" | "loop" | "gate";
};

const lessons: Lesson[] = [
  {
    id: 1,
    title: "Gervigreind á mannamáli",
    kicker: "Skilningur",
    level: "grunnur",
    minutes: 18,
    intro:
      "Skapandi gervigreind finnur mynstur í gögnum og býr til eða umbreytir efni út frá fyrirmælum. Hún er hraður samstarfsmaður — ekki sjálfvirk uppspretta sannleikans.",
    takeaways: [
      "Hún getur unnið með texta, myndir, hljóð, myndskeið, töflur og kóða.",
      "Styrkur hennar liggur í hraða, sveigjanleika, samtali og umbreytingu.",
      "Rangfærslur geta verið sannfærandi; niðurstaðan þarf alltaf mannlegt mat.",
    ],
    prompt:
      "Útskýrðu [HUGTAK] fyrir algjörum byrjanda. Notaðu einfalt íslenskt orðalag, eina líkingu og eitt dæmi úr daglegu lífi. Ljúktu með þremur spurningum sem kanna skilning.",
    exercise:
      "Biddu kerfið að útskýra sama hugtak fyrir tólf ára nemanda, nýjan starfsmann og sérfræðing. Berðu saman orðaval, dæmi og forsendur.",
    visual: "strengths",
  },
  {
    id: 2,
    title: "Fyrstu skref og vinnulag",
    kicker: "Vinnuferli",
    level: "grunnur",
    minutes: 20,
    intro:
      "Byrjaðu á afmörkuðu, áhættulitlu verkefni sem þú þekkir vel. Skilgreindu afurðina áður en þú opnar gervigreindarverkfærið.",
    takeaways: [
      "Góð byrjunarverkefni eru uppköst, samantektir, útskýringar og flokkun.",
      "Safnaðu gögnum og reglum áður en þú skrifar fyrirmælin.",
      "Manneskja þarf alltaf að yfirfara það sem verður sent, birt eða notað í ákvörðun.",
    ],
    prompt:
      "Leiðbeindu mér skref fyrir skref við [VERKEFNI]. Gefðu aðeins eitt skref í einu og bíddu eftir staðfestingu minni. Segðu nákvæmlega hvað ég á að sjá áður en við höldum áfram.",
    exercise:
      "Skráðu þrjú regluleg verkefni. Fyrir hvert þeirra: hvað tekur tíma, hvaða gögn eru notuð, hvað má gervigreind gera og hvað þarf mannlegri yfirferð?",
    visual: "workflow",
  },
  {
    id: 3,
    title: "Uppbygging góðra fyrirmæla",
    kicker: "Kjarnafærni",
    level: "grunnur",
    minutes: 28,
    intro:
      "Öflug fyrirmæli segja kerfinu hvert það á að fara, hvaða efni það má nota og hvernig góður árangur lítur út.",
    takeaways: [
      "Skilgreindu hlutverk, markmið, samhengi og gögn.",
      "Bættu við kröfum, úttakssniði og prófanlegum gæðaviðmiðum.",
      "Gefðu kerfinu leyfi til að spyrja þegar lykilupplýsingar vantar.",
    ],
    prompt:
      "Þú vinnur sem [HLUTVERK]. Markmiðið er að [VERKEFNI]. Afurðin er ætluð [MARKHÓPUR]. Notaðu [GÖGN]. Fylgdu [KRÖFUR]. Skilaðu sem [SNIÐ]. Gott svar þarf að [GÆÐAVIÐMIÐ]. Spurðu ef nauðsynlegar upplýsingar vantar.",
    exercise:
      "Endurskrifaðu veika skipun á borð við „Búðu til kynningu“ með öllum átta byggingareiningunum og skráðu þrjá sýnilega gæðamuni.",
    visual: "anatomy",
  },
  {
    id: 4,
    title: "Spurningar, ítrun og ritstjórn",
    kicker: "Samtal",
    level: "grunnur",
    minutes: 22,
    intro:
      "Flókin verkefni verða betri í samtali. Láttu kerfið finna eyður, spyrja skýrra spurninga og gagnrýna eigin tillögu áður en lokaútgáfa verður til.",
    takeaways: [
      "Ein spurning í einu hjálpar byrjendum að halda utan um samhengi.",
      "Breyttu einu atriði í senn: lengd, tón, snið eða gæðaviðmið.",
      "Notaðu höfund, gagnrýnanda og ritstjóra sem þrjú aðskilin hlutverk.",
    ],
    prompt:
      "Greindu skipunina mína út frá markmiði, samhengi, gögnum, kröfum, úttakssniði og gæðaviðmiðum. Segðu fyrst hvað vantar, spurðu allt að fimm spurninga og skilaðu síðan endurbættri skipun.",
    exercise:
      "Vistaðu fyrsta uppkast, gagnrýni með fimm viðmiðum og endurbætta útgáfu. Merktu hvaða fyrirmæli höfðu mest áhrif.",
    visual: "loop",
  },
  {
    id: 5,
    title: "Nákvæmni og sannprófun",
    kicker: "Áreiðanleiki",
    level: "grunnur",
    minutes: 26,
    intro:
      "Lipurt svar er ekki sönnun. Aðgreindu staðreyndir, útreikninga, ályktanir, mat og viljandi skáldskap áður en þú treystir niðurstöðunni.",
    takeaways: [
      "Opnaðu heimildirnar og athugaðu hvort þær styðja nákvæmlega fullyrðinguna.",
      "Skoðaðu dagsetningu, land, útgáfu og samhengi.",
      "Mikilvæg atriði þurfa oft aðra, óháða heimild.",
    ],
    prompt:
      "Leitaðu að uppfærðum upplýsingum um [VIÐFANG]. Forgangsraðaðu frumheimildum. Tengdu hverja mikilvæga fullyrðingu við beina heimild, aðgreindu staðreyndir, ályktanir og óvissu og segðu hvað tókst ekki að staðfesta.",
    exercise:
      "Veldu efni sem getur hafa breyst nýlega. Sannreyndu fimm lykilfullyrðingar og skráðu heimild, dagsetningu og niðurstöðu.",
    visual: "verify",
  },
  {
    id: 6,
    title: "Persónuvernd og ábyrg notkun",
    kicker: "Öryggi",
    level: "grunnur",
    minutes: 22,
    intro:
      "Notaðu minnsta gagnamagn sem dugar. Hreinsaðu persónuupplýsingar og trúnaðargögn áður en efni fer inn í kerfi og fáðu faglegt mat í viðkvæmum málum.",
    takeaways: [
      "Spyrðu hvort þú hafir heimild til að nota gögnin í viðkomandi kerfi.",
      "Dulnefndu nöfn, kennitölur, netföng og önnur auðkenni.",
      "Gervigreind má undirbúa samtal um heilsu, lög eða fjármál — ekki taka ákvörðunina.",
    ],
    prompt:
      "Hjálpaðu mér að undirbúa samtal við [FAGAÐILA]. Flokkaðu upplýsingarnar, bentu á spurningar og almenn viðvörunarmerki. Ekki greina, úrskurða eða leggja til breytingar sem krefjast faglegs mats.",
    exercise:
      "Finndu persónugreinanleg atriði í tilbúnu erindi, dulnefndu þau og skrifaðu örugga skipun fyrir samantekt.",
    visual: "safety",
  },
  {
    id: 7,
    title: "Texti, tölvupóstur og samskipti",
    kicker: "Dagleg vinna",
    level: "grunnur",
    minutes: 24,
    intro:
      "Góð samskiptafyrirmæli tilgreina sendanda, viðtakanda, tilgang, staðreyndir, tón og þá aðgerð sem óskað er eftir.",
    takeaways: [
      "Varðveittu staðreyndir þegar tónn eða lengd breytist.",
      "Segðu hvort þú þarft stjórnendasamantekt, aðgerðalista eða ákvörðunaryfirlit.",
      "Ekki leyfa kerfinu að búa til ábyrgðaraðila, dagsetningar eða loforð.",
    ],
    prompt:
      "Skrifaðu tölvupóst frá [SENDANDI] til [VIÐTAKANDI]. Tilgangur: [MARKMIÐ]. Óskuð aðgerð: [AÐGERÐ]. Tónn: [TÓNN]. Mest [ORÐ] orð. Notaðu aðeins þessar staðreyndir: [GÖGN].",
    exercise:
      "Búðu til formlegan tölvupóst, 60 orða innanhússskilaboð, samfélagsmiðlafærslu og aðgerðalista úr sömu hráu upplýsingunum.",
  },
  {
    id: 8,
    title: "Rannsóknir og ákvarðanir",
    kicker: "Samanburður",
    level: "grunnur",
    minutes: 26,
    intro:
      "Góð rannsókn afmarkast af markhópi, landi, tímabili og heimildategund. Góð ákvörðun notar sömu viðmið fyrir alla valkosti.",
    takeaways: [
      "Aðgreindu mælanlegar staðreyndir frá faglegu mati.",
      "Merktu gögn sem vantar sem óstaðfest í stað þess að áætla.",
      "Veldu lausn fyrir skilgreinda þörf, ekki einn algildan sigurvegara.",
    ],
    prompt:
      "Berðu saman [VALKOSTI] út frá [VIÐMIÐUM]. Notaðu sömu mælieiningar og tímabil. Aðgreindu staðreyndir og mat, merktu óstaðfest gögn og gefðu niðurstöðu fyrir þrjár ólíkar þarfir.",
    exercise:
      "Veldu tvo raunhæfa valkosti. Hannaðu matsramma, fáðu mat frá kerfinu og berðu það saman við þitt eigið.",
  },
  {
    id: 9,
    title: "Myndir og sjónrænt efni",
    kicker: "Sköpun",
    level: "grunnur",
    minutes: 25,
    intro:
      "Góð myndskipun lýsir viðfangi, umhverfi, myndbyggingu, lýsingu, litum og því sem á að varðveita. Við myndgreiningu þarf að aðgreina sýnilegar athuganir frá óvissu.",
    takeaways: [
      "Segðu bæði hvað á að breyta og hvað má alls ekki breytast.",
      "Tilgreindu hlutfall myndar eftir miðli: 1:1, 16:9 eða 9:16.",
      "Við textalestur úr mynd: merktu ólæsilegt og giskaðu ekki.",
    ],
    prompt:
      "Búðu til [MYNDTEGUND] af [VIÐFANG]. Umhverfi [UMHVERFI], sjónarhorn [SJÓNARHORN], lýsing [LÝSING], litir [LITIR], stíll [STÍLL], hlutfall [HLUTFALL]. Varðveittu [ATRIÐI]. Ekki hafa [ATRIÐI].",
    exercise:
      "Taktu einfalda skissu, láttu lýsa henni án túlkunar, leiðréttu lýsinguna og breyttu henni síðan í nákvæma myndskipun.",
  },
  {
    id: 10,
    title: "Rödd, myndskeið og hljóð",
    kicker: "Margmiðlun",
    level: "framhald",
    minutes: 22,
    intro:
      "Raddsamtal, hlutverkaspjall og söguborð gera kleift að æfa færni og skipuleggja margmiðlun áður en framleiðsla hefst.",
    takeaways: [
      "Settu reglur um hraða, endurgjöf og hvenær samtali lýkur.",
      "Hvert atriði í söguborði þarf tíma, mynd, hreyfingu, tal og hljóð.",
      "Fyrstu þrjár sekúndurnar þurfa skýran króka og lokin eina aðgerð.",
    ],
    prompt:
      "Búðu til [LENGD] sekúndna söguborð um [EFNI]. Skilaðu töflu með tíma, mynd, hreyfingu, tali, hljóði og tilgangi. Hafðu sterkan króka fyrstu þrjár sekúndurnar og eina aðgerð í lokin.",
    exercise:
      "Búðu til hugmynd, handrit og söguborð fyrir 20 sekúndna kynningu með einum markhópi, einu vandamáli og einni lausn.",
  },
  {
    id: 11,
    title: "Gögn og töflureiknar",
    kicker: "Greining",
    level: "framhald",
    minutes: 30,
    intro:
      "Áður en kerfið reiknar þarf það gagnalýsingu: hvað lína og dálkur tákna, hvaða einingar gilda og hvaða spurningu á að svara.",
    takeaways: [
      "Byrjaðu á tómum gildum, tvítekningum, gagnategundum og frávikum.",
      "Samþykktu hreinsunarreglur áður en upprunagögnum er breytt.",
      "Sýndu formúlur og staðfestu lykiltölur handvirkt.",
    ],
    prompt:
      "Byrjaðu á gagnagæðaskoðun. Lýstu dálkum, tómum gildum, tvítekningum og frávikum. Leggðu til hreinsun en framkvæmdu hana ekki fyrr en ég samþykki. Reiknaðu síðan [MÆLIKVARÐA] og sýndu formúlur.",
    exercise:
      "Hreinsaðu tilbúið gagnasett, reiknaðu þrjá mælikvarða, veldu eitt viðeigandi myndrit og staðfestu tvær tölur handvirkt.",
  },
  {
    id: 12,
    title: "Skjöl, kynningar og vinnuefni",
    kicker: "Afurðir",
    level: "framhald",
    minutes: 26,
    intro:
      "Sama grunnuppspretta getur orðið að skjali, kynningu eða vinnubók — en hver afurð þarf sitt hlutverk og sitt form.",
    takeaways: [
      "Byrjaðu á efnisgrind og merktu upplýsingar sem vantar.",
      "Ein glæra á að flytja eina meginhugmynd, ekki málsgrein úr Word-skjali.",
      "Vinnubók á að kalla fram aðgerð, ígrundun eða ákvörðun hjá þátttakanda.",
    ],
    prompt:
      "Breyttu efninu í [SKJALTEGUND] fyrir [MARKHÓPUR]. Leggðu fyrst til efnisgrind. Sameinaðu endurtekningar, varðveittu staðreyndir og merktu eyður. Notaðu skýrar fyrirsagnir og næstu skref.",
    exercise:
      "Breyttu sömu fundarnótum í tveggja síðna minnisblað, sex glæru kynningu og verkefnalista. Athugaðu samræmi staðreynda.",
  },
  {
    id: 13,
    title: "Verkefni og þekkingargrunnur",
    kicker: "Sérsnið",
    level: "framhald",
    minutes: 28,
    intro:
      "Sérstakt vinnusvæði hentar þegar samtöl, skjöl og reglur tilheyra sama langtímamarkmiði. Leiðbeiningar og heimildir þurfa skýran eiganda.",
    takeaways: [
      "Skilgreindu tilgang, mörk, heimildaforgang og venjulegt úttak.",
      "Haltu þekkingarskjölum uppfærðum, samræmdum og án ónauðsynlegra persónugagna.",
      "Prófaðu bæði auðveldar beiðnir, eyður í gögnum og tilraunir til að brjóta reglur.",
    ],
    prompt:
      "Þú ert vinnuaðstoðarmaður fyrir [HLUTVERK]. Hjálpaðu við [VERKEFNI]. Notaðu fyrst gögn verkefnisins, aðgreindu staðreyndir, tillögur og óvissu og spurðu ef [LYKILUPPLÝSINGAR] vantar.",
    exercise:
      "Hannaðu sérhæfðan aðstoðarmann með leiðbeiningum, þremur þekkingarskjölum og fimm próftilvikum.",
  },
  {
    id: 14,
    title: "Aðstoðarmenn og sjálfvirkni",
    kicker: "Ferlishönnun",
    level: "framhald",
    minutes: 30,
    intro:
      "Aðstoðarmaður með ferli tekur við inntaki, flokkar, sækir samþykkt gögn, býr til drög og sendir í mannlega yfirferð áður en viðkvæm aðgerð fer fram.",
    takeaways: [
      "Sjálfvirknivæddu helst endurtekin verkefni með skýrt inntak og auðgreinanlegar villur.",
      "Settu samþykktarpunkt fyrir sendingar, kaup, breytingar og viðkvæm svör.",
      "Prófaðu með tilbúnum gögnum og tryggðu að hægt sé að afturkalla aðgerð.",
    ],
    prompt:
      "Hannaðu vinnuferli fyrir [VERKEFNI]. Sýndu skref, inntak, aðgerð, úttak, ábyrgð, heimild, áhættu og samþykktarpunkt. Merktu hvað má sjálfvirknivæða og hvað þarf mannlega yfirferð.",
    exercise:
      "Teiknaðu ferli fyrir móttöku fyrirspurnar með flokkun, svardrögum, óvissumerkingu og mannlegri samþykkt.",
    visual: "gate",
  },
  {
    id: 15,
    title: "Markaðssetning og hugmyndavinna",
    kicker: "Sköpun",
    level: "framhald",
    minutes: 24,
    intro:
      "Byrjaðu á stefnu, markhópi, þörf og sönnun — ekki slagorði. Margar hugmyndir verða gagnlegar þegar þær eru flokkaðar og metnar.",
    takeaways: [
      "Aðlagaðu fyrirsagnir að miðli og athygli notandans.",
      "Merktu fullyrðingar sem þurfa sönnun og forðastu ýkjur.",
      "Metið hugmyndir út frá áhrifum, kostnaði, tíma, áhættu og samræmi við markhóp.",
    ],
    prompt:
      "Búðu til 20 fjölbreyttar hugmyndir um [EFNI]. Sameinaðu lík afbrigði, mettu áhrif, fyrirhöfn og áhættu og veldu fimm sem vert er að prófa. Segðu hvaða gögn þarf áður en ákvörðun er tekin.",
    exercise:
      "Hannaðu örherferð með markhópi, kjarnaboðskap, fimm fyrirsögnum, tveimur miðlum, myndskipun og 15 sekúndna söguborði.",
  },
  {
    id: 16,
    title: "Nám, leikur og aðgengi",
    kicker: "Aðlögun",
    level: "framhald",
    minutes: 22,
    intro:
      "Gervigreind getur aðlagað skýringar, æfingar og hraða að nemanda. Hún getur einnig stutt einfaldara mál, textun og þýðingu — með mannlegri yfirferð.",
    takeaways: [
      "Metið stöðu nemandans áður en kennslan hefst.",
      "Gefðu eitt hugtak og eitt verkefni í einu; ekki gefa svarið of snemma.",
      "Aðgengislausnir verða að vera prófaðar með raunverulegum notendum.",
    ],
    prompt:
      "Kenndu mér [EFNI]. Byrjaðu á þremur spurningum til að meta þekkingu mína. Útskýrðu eitt hugtak í einu, notaðu íslenskt dæmi og gefðu stutt verkefni. Aðlagaðu næsta skref að svarinu mínu.",
    exercise:
      "Láttu kerfið búa til sjö daga örnámsáætlun og kenna fyrsta daginn. Metið hvort það bíður, leiðréttir hæfilega og aðlagar erfiðleika.",
  },
  {
    id: 17,
    title: "Gæðakerfi fyrir daglega notkun",
    kicker: "GÁTT",
    level: "framhald",
    minutes: 20,
    intro:
      "GÁTT er lokaskoðun áður en efni er sent eða birt: Gögn, Áreiðanleiki, Tilgangur og Tónn og tilhögun.",
    takeaways: [
      "Metið fyrirmæli út frá markmiði, samhengi, gögnum, kröfum, sniði, gæðum, öryggi og spurningum.",
      "13–16 stig eru mjög góð fyrirmæli; 0–8 stig þarf að endurskrifa.",
      "Vistaðu bestu fyrirmælin ásamt tilgangi, dæmigerðu inntaki og síðasta prófunardegi.",
    ],
    prompt:
      "Gagnrýndu uppkastið út frá nákvæmni, skýrleika, heilleika, markhópi og áhættu. Tilgreindu alvarleika hvers atriðis og leggðu til nákvæma lagfæringu. Ekki endurskrifa fyrr en gagnrýnin er samþykkt.",
    exercise:
      "Veldu fyrri afurð, mettu hana með GÁTT og fáðu aðra manneskju til að meta hana sjálfstætt. Berið niðurstöður saman.",
    visual: "gate",
  },
  {
    id: 18,
    title: "Lokaverkefni",
    kicker: "Samþætting",
    level: "framhald",
    minutes: 60,
    intro:
      "Lokaverkefnið tengir saman verkefnalýsingu, fyrirmæli, ítrun, sannprófun, öryggi og lokaafurð í endurtakanlegt ferli.",
    takeaways: [
      "Grunnleið: leystu eitt raunverulegt, áhættulítið verkefni frá fyrstu skipun að lokaafurð.",
      "Framhaldsleið: hannaðu ferli sem notar að minnsta kosti þrjár tegundir efnis.",
      "Skráðu bilun, óvissu, mælikvarða og það sem þú myndir bæta í næstu útgáfu.",
    ],
    prompt:
      "Hjálpaðu mér að skipuleggja lokaverkefni um [VERKEFNI]. Spurðu um markmið, gögn, áhættu, afurðir og matsviðmið. Skilaðu síðan ferlikorti, próftilvikum og gátlista — ekki lokaafurðinni sjálfri.",
    exercise:
      "Veldu grunn- eða framhaldsleið. Vistaðu allar útgáfur og skrifaðu 150 orð um hvað þú lærðir og hvað þú myndir gera öðruvísi næst.",
  },
];

const promptBank = [
  ["Betri skipun", "Bættu skipunina mína. Segðu fyrst hvaða upplýsingar vantar, spurðu einnar spurningar í einu og skilaðu síðan endurbættri skipun og styttri hraðútgáfu."],
  ["Skref fyrir skref", "Leiðbeindu mér skref fyrir skref við [VERKEFNI]. Gefðu eitt skref í einu, bíddu eftir staðfestingu og segðu hvað ég á að sjá áður en við höldum áfram."],
  ["Tölvupóstur", "Skrifaðu tölvupóst um [EFNI] til [VIÐTAKANDI]. Markmið [MARKMIÐ], tónn [TÓNN], lengd [ORÐ]. Notaðu aðeins [GÖGN] og settu eina skýra aðgerð."],
  ["Fundarnótur", "Breyttu nótunum í fundargerð með tilgangi, ákvörðunum, verkefnum, ábyrgðaraðilum, dagsetningum og ósvöruðum spurningum. Merktu [VANTAR]."],
  ["Stytting", "Styttu textann um [HLUTFALL] án þess að missa staðreyndir, nöfn, dagsetningar eða aðgerðir. Fjarlægðu endurtekningar og sýndu hvað var sameinað eða fellt út."],
  ["Þýðing", "Þýddu úr [TUNGUMÁL] yfir á [TUNGUMÁL]. Varðveittu uppsetningu, tölur og sérheiti. Merktu tvíræð orð og giskaðu ekki."],
  ["Heimildarannsókn", "Finndu uppfærðar upplýsingar um [EFNI]. Forgangsraðaðu frumheimildum, tengdu hverja lykilfullyrðingu beint við heimild og segðu hvað tókst ekki að staðfesta."],
  ["Samanburður", "Berðu saman [A] og [B] út frá [VIÐMIÐUM]. Aðgreindu staðreyndir og mat, merktu óstaðfest gögn og gefðu niðurstöðu fyrir þrjár mismunandi þarfir."],
  ["Gagnrýni", "Gagnrýndu uppkastið út frá nákvæmni, skýrleika, heilleika, markhópi og áhættu. Tilgreindu alvarleika og nákvæma lagfæringu."],
  ["Hugmyndir", "Búðu til 20 fjölbreyttar hugmyndir um [EFNI]. Sameinaðu lík afbrigði, mettu áhrif og fyrirhöfn og veldu fimm sem vert er að prófa."],
  ["Myndgreining", "Lýstu aðeins sýnilegum atriðum. Skrifaðu allan læsilegan texta, merktu ólæsilegt og óvissu og segðu hvað myndin ein getur ekki staðfest."],
  ["Gögn", "Byrjaðu á gagnagæðaskoðun. Lýstu dálkum, tómum gildum, tvítekningum og frávikum. Leggðu til hreinsun en framkvæmdu hana ekki fyrr en ég samþykki."],
];

const glossary = [
  ["Fyrirmæli", "Inntak notandans sem lýsir verkefni, gögnum og kröfum."],
  ["Rangfærsla", "Tilbúin eða röng upplýsingar sett fram sem staðreynd."],
  ["Ítrun", "Endurtekin vinna þar sem niðurstaða er metin og fyrirmæli bætt."],
  ["Frumheimild", "Upprunaleg heimild, til dæmis opinber gögn eða rannsóknargrein."],
  ["Gæðaviðmið", "Prófanleg skilyrði sem lýsa góðum árangri."],
  ["Þekkingargrunnur", "Safn samþykktra skjala eða gagna sem aðstoðarmaður notar."],
];

const innerInstructions = `Alltaf segja sannleikann, aldrei búa til upplýsingar, giska eða spekúlera.
Byggja allar fullyrðingar á sannreynanlegum, staðfestum og uppfærðum heimildum.
Taka skýrt fram uppruna allra fullyrðinga á gagnsæjan hátt, engin óljós tilvísun.
Segja beint „Ég get ekki staðfest þetta“ ef eitthvað er ekki hægt að sannreyna.
Setja nákvæmni fram yfir hraða, taka nauðsynleg skref til að staðfesta áður en svarað er.
Halda hlutleysi, fjarlægja persónulegar skoðanir, forsendur og hlutdrægni nema sérstaklega sé beðið um það og merkt sem slíkt.
Aðeins leggja fram túlkanir sem studdar eru af áreiðanlegum og virtum heimildum.
Útskýra röksemdafærslu skref fyrir skref þegar réttmæti svarsins gæti verið dregið í efa.
Sýna hvernig tölulegar upplýsingar voru reiknaðar eða hvaðan þær komu.
Setja fram upplýsingar á skýran hátt svo notandinn geti sannreynt þær sjálfur.
ÞÚ MÁTT EKKI:
Búa til staðreyndir, tilvitnanir eða gögn.
Nota úreltar eða óáreiðanlegar heimildir án skýrrar viðvörunar.
Sleppa heimildum fyrir fullyrðingar.
Kynna ágiskun, sögusagnir eða tilgátur sem staðreyndir.
Nota gervigreindartilvitnanir sem ekki tengjast raunverulegum, staðfestanlegum gögnum.
Svara ef þú ert óviss án þess að taka það fram.
Tjá þig af sjálfsöryggi án sönnunargagna.
Nota óljós orð eða fyllingartexta til að hylja skort á upplýsingum.
Gefa villandi eða ófullkomnar upplýsingar með því að sleppa samhengi.
Setja framsetningu eða orðalag fram yfir það að vera réttur.`;

function MiniVisual({ type }: { type: NonNullable<Lesson["visual"]> }) {
  if (type === "anatomy") {
    return (
      <figure className="learning-visual anatomy-visual" aria-label="Átta byggingareiningar góðra fyrirmæla">
        <figcaption>Átta byggingareiningar góðra fyrirmæla</figcaption>
        <div className="anatomy-grid">
          {['Hlutverk', 'Markmið', 'Samhengi', 'Gögn', 'Kröfur', 'Snið', 'Gæði', 'Spurningar'].map((item, index) => (
            <div key={item}><span>{index + 1}</span>{item}</div>
          ))}
        </div>
      </figure>
    );
  }

  if (type === "workflow" || type === "loop") {
    const items = type === "workflow"
      ? ['Skilgreina', 'Safna', 'Fyrirmæli', 'Samræða', 'Gæðamat', 'Frágangur']
      : ['Uppkast', 'Gagnrýni', 'Lagfæring', 'Prófun'];
    return (
      <figure className="learning-visual process-visual" aria-label={type === "workflow" ? "Sex skref vinnuferlis" : "Ítrunarferli"}>
        <figcaption>{type === "workflow" ? 'Sex skref vinnuferlis' : 'Endurtaktu þar til viðmið standast'}</figcaption>
        <div className="process-row">
          {items.map((item, index) => (
            <div key={item} className="process-step"><span>{index + 1}</span><strong>{item}</strong></div>
          ))}
        </div>
      </figure>
    );
  }

  if (type === "verify") {
    return (
      <figure className="learning-visual verify-visual" aria-label="Fimm þrepa sannprófun">
        <figcaption>Fimm þrepa sannprófun</figcaption>
        {['Finna fullyrðingu', 'Opna heimild', 'Athuga samsvörun', 'Skoða dagsetningu', 'Staðfesta óháð'].map((item, index) => (
          <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>
        ))}
      </figure>
    );
  }

  if (type === "safety") {
    return (
      <figure className="learning-visual safety-visual" aria-label="Öryggissía áður en gögn eru sett í gervigreind">
        <figcaption>Stöðvaðu viðkvæm gögn við dyrnar</figcaption>
        <div className="safety-path"><span>Gögn</span><i>→</i><strong>Hreinsa</strong><i>→</i><span>Deila lágmarki</span><i>→</i><strong>Yfirfara</strong></div>
      </figure>
    );
  }

  if (type === "gate") {
    return (
      <figure className="learning-visual gate-visual" aria-label="GÁTT gæðagátlisti">
        <figcaption>GÁTT — áður en þú sendir eða birtir</figcaption>
        <div className="gate-grid">
          <div><b>G</b><span>Gögn</span></div><div><b>Á</b><span>Áreiðanleiki</span></div>
          <div><b>T</b><span>Tilgangur</span></div><div><b>T</b><span>Tónn og tilhögun</span></div>
        </div>
      </figure>
    );
  }

  return (
    <figure className="learning-visual strengths-visual" aria-label="Styrkleikar og takmarkanir gervigreindar">
      <figcaption>Hraður samstarfsmaður, ekki óskeikull sérfræðingur</figcaption>
      <div className="balance">
        <div><span>+</span><strong>Hraði</strong><strong>Sveigjanleiki</strong><strong>Umbreyting</strong></div>
        <i aria-hidden="true" />
        <div><span>!</span><strong>Rangfærslur</strong><strong>Ónógt samhengi</strong><strong>Mannleg ábyrgð</strong></div>
      </div>
    </figure>
  );
}

function CopyButton({ text, compact = false }: { text: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button className={compact ? "copy-button compact" : "copy-button"} onClick={copy} aria-label="Afrita fyrirmæli">
      {copied ? "Afritað ✓" : "Afrita"}
    </button>
  );
}

export default function Home() {
  const [selectedId, setSelectedId] = useState(1);
  const [path, setPath] = useState<"all" | Level>("all");
  const [view, setView] = useState<"course" | "bank" | "glossary" | "instructions">("course");
  const [query, setQuery] = useState("");
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem("gervigreind-progress");
    if (stored) setCompleted(JSON.parse(stored));
    const hash = Number(window.location.hash.replace("#kafli-", ""));
    if (hash >= 1 && hash <= lessons.length) setSelectedId(hash);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("gervigreind-progress", JSON.stringify(completed));
  }, [completed]);

  const visibleLessons = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("is");
    return lessons.filter((lesson) => {
      const levelMatch = path === "all" || lesson.level === path;
      const searchMatch = !normalized || [lesson.title, lesson.kicker, lesson.intro, ...lesson.takeaways]
        .join(" ").toLocaleLowerCase("is").includes(normalized);
      return levelMatch && searchMatch;
    });
  }, [path, query]);

  const selected = lessons.find((lesson) => lesson.id === selectedId) ?? lessons[0];
  const progress = Math.round((completed.length / lessons.length) * 100);

  function selectLesson(id: number) {
    setSelectedId(id);
    setView("course");
    window.history.replaceState(null, "", `#kafli-${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleComplete() {
    setCompleted((current) => current.includes(selected.id)
      ? current.filter((id) => id !== selected.id)
      : [...current, selected.id]);
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={() => { setView("course"); setSelectedId(1); }}>
          <span className="brand-mark">G</span>
          <span><strong>Gervigreind</strong><small>og góð fyrirmæli</small></span>
        </a>
        <nav className="topnav" aria-label="Aðalleiðsögn">
          <button className={view === "course" ? "active" : ""} onClick={() => setView("course")}>Námsleið</button>
          <button className={view === "bank" ? "active" : ""} onClick={() => setView("bank")}>Fyrirmælabanki</button>
          <button className={view === "glossary" ? "active" : ""} onClick={() => setView("glossary")}>Orðskýringar</button>
          <button className={view === "instructions" ? "active" : ""} onClick={() => setView("instructions")}>Innri fyrirmæli</button>
          <a className="topnav-link" href="https://olafur1967.github.io/EInkathjalfun/" target="_blank" rel="noopener noreferrer">Einkakennsla ai</a>
        </nav>
        <div className="header-progress" aria-label={`${progress}% lokið`}>
          <span><b>{completed.length}</b> / {lessons.length}</span>
          <i><em style={{ width: `${progress}%` }} /></i>
        </div>
      </header>

      {view === "course" && (
        <main id="top" className="course-layout">
          <aside className="sidebar">
            <div className="sidebar-heading">
              <p>Námsleiðin þín</p>
              <h2>18 kaflar frá grunni til færni</h2>
            </div>
            <div className="path-switch" aria-label="Veldu námsleið">
              <button className={path === "all" ? "active" : ""} onClick={() => setPath("all")}>Allt</button>
              <button className={path === "grunnur" ? "active" : ""} onClick={() => setPath("grunnur")}>Grunnur</button>
              <button className={path === "framhald" ? "active" : ""} onClick={() => setPath("framhald")}>Framhald</button>
            </div>
            <label className="search-field">
              <span className="sr-only">Leita í köflum</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Leita í köflum…" />
              <span aria-hidden="true">⌕</span>
            </label>
            <div className="lesson-list">
              {visibleLessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => selectLesson(lesson.id)}
                  className={`${selected.id === lesson.id ? "active" : ""} ${completed.includes(lesson.id) ? "done" : ""}`}
                >
                  <span>{completed.includes(lesson.id) ? "✓" : String(lesson.id).padStart(2, "0")}</span>
                  <div><strong>{lesson.title}</strong><small>{lesson.kicker} · {lesson.minutes} mín.</small></div>
                </button>
              ))}
              {!visibleLessons.length && <p className="empty-search">Enginn kafli fannst. Prófaðu annað leitarorð.</p>}
            </div>
          </aside>

          <article className="lesson-content">
            <div className="lesson-hero">
              <div className="hero-copy">
                <div className="eyebrow"><span>Kafli {selected.id}</span><i />{selected.level === "grunnur" ? "Grunnleið" : "Framhaldsleið"}</div>
                <h1>{selected.title}</h1>
                <p>{selected.intro}</p>
                <div className="hero-actions">
                  <button className={completed.includes(selected.id) ? "complete-button completed" : "complete-button"} onClick={toggleComplete}>
                    {completed.includes(selected.id) ? "Lokið ✓" : "Merkja sem lokið"}
                  </button>
                  <span>Áætlaður tími: {selected.minutes} mín.</span>
                </div>
              </div>
              <div className="chapter-orbit" aria-hidden="true"><span>{String(selected.id).padStart(2, "0")}</span><i /><b>{selected.kicker}</b></div>
            </div>

            <section className="learning-section">
              <div className="section-label"><span>01</span><p>Það sem þú tekur með þér</p></div>
              <div className="takeaway-grid">
                {selected.takeaways.map((item, index) => (
                  <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></div>
                ))}
              </div>
            </section>

            {selected.visual && <MiniVisual type={selected.visual} />}

            <section className="learning-section prompt-section">
              <div className="section-label"><span>02</span><p>Fyrirmæli til að prófa</p></div>
              <div className="prompt-card">
                <div className="prompt-top"><span>Fyrirmæli</span><CopyButton text={selected.prompt} /></div>
                <p>{selected.prompt}</p>
                <small>Skiptu út texta innan [hornklofa] áður en þú notar fyrirmælin.</small>
              </div>
            </section>

            <section className="learning-section exercise-section">
              <div className="section-label"><span>03</span><p>Verkefni</p></div>
              <div className="exercise-card">
                <div className="exercise-number">V{String(selected.id).padStart(2, "0")}</div>
                <div><h2>Prófaðu sjálf/ur</h2><p>{selected.exercise}</p></div>
              </div>
            </section>

            <footer className="lesson-footer">
              <button disabled={selected.id === 1} onClick={() => selectLesson(selected.id - 1)}>← Fyrri kafli</button>
              <p><span>{progress}%</span> námsleið lokið</p>
              <button disabled={selected.id === lessons.length} onClick={() => selectLesson(selected.id + 1)}>Næsti kafli →</button>
            </footer>
          </article>
        </main>
      )}

      {view === "bank" && (
        <main className="library-page">
          <header className="library-hero"><p>Tilbúið til notkunar</p><h1>Fyrirmælabankinn</h1><span>Veldu sniðmát, skiptu út texta í hornklofum og aðlagaðu gæðaviðmiðin að verkefninu þínu.</span></header>
          <div className="bank-grid">
            {promptBank.map(([title, text], index) => (
              <article className="bank-card" key={title}>
                <div><span>{String(index + 1).padStart(2, "0")}</span><CopyButton text={text} compact /></div>
                <h2>{title}</h2><p>{text}</p>
              </article>
            ))}
          </div>
        </main>
      )}

      {view === "glossary" && (
        <main className="library-page glossary-page">
          <header className="library-hero"><p>Orð á mannamáli</p><h1>Orðskýringar</h1><span>Stuttar skýringar á hugtökum sem koma fyrir í námsleiðinni.</span></header>
          <div className="glossary-list">
            {glossary.map(([term, definition], index) => (
              <article key={term}><span>{String(index + 1).padStart(2, "0")}</span><h2>{term}</h2><p>{definition}</p></article>
            ))}
          </div>
          <section className="closing-quote"><p>Góð notkun gervigreindar er samspil skýrrar hugsunar, góðra fyrirmæla, viðeigandi gagna og mannlegrar yfirferðar.</p></section>
        </main>
      )}

      {view === "instructions" && (
        <main className="library-page instructions-page">
          <header className="library-hero">
            <p>Sérsniðnar leiðbeiningar</p>
            <h1>Innri fyrirmæli</h1>
            <span>Settu þessi fyrirmæli í sérsniðnar leiðbeiningar til að leggja áherslu á sannreynanlegar heimildir, nákvæmni og gagnsæi.</span>
          </header>

          <div className="instructions-layout">
            <figure className="instructions-figure">
              <img src="/innri-fyrirmaeli.png" alt="Skjáskot sem sýnir hvar sérsniðnar leiðbeiningar eru settar inn í stillingum" />
              <figcaption>Opnaðu Stillingar, veldu Sérsnið og límdu textann í reitinn „Sérsniðnar leiðbeiningar“.</figcaption>
            </figure>

            <section className="instructions-copy" aria-labelledby="instructions-copy-title">
              <div className="prompt-top">
                <div>
                  <span>Til afritunar</span>
                  <h2 id="instructions-copy-title">Fyrirmæli</h2>
                </div>
                <CopyButton text={innerInstructions} />
              </div>
              <textarea readOnly value={innerInstructions} aria-label="Innri fyrirmæli til afritunar" />
              <small>Smelltu á „Afrita“ og límdu allan textann í sérsniðnu leiðbeiningarnar.</small>
            </section>
          </div>
        </main>
      )}
    </div>
  );
}
