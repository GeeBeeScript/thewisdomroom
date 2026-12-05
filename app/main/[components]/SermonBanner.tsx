"use client";

import { ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";

const SermonBanner = () => {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (hidden) return null;

  return (
    <>
      <div
        role="button"
        onClick={() => setOpen(true)}
        className="relative w-[90%] max-sm:w-[95%] lg:w-[85%] mx-auto mt-3 px-4 py-3 rounded-md bg-gray-200/60 cursor-pointer hover:bg-gray-200/80 transition-colors"
      >
        <button
          aria-label="Close banner"
          onClick={(e) => {
            e.stopPropagation();
            setHidden(true);
          }}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={16} />
        </button>
        <p className="font-fraunces font-semibold underline pr-10">
          Allékyrkan Smedjebacken Sermon
        </p>
        <p className="flex items-center justify-end gap-1 mt-3 text-sm font-fira">
          Open <ArrowRight size={16} />
        </p>
      </div>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-800/80 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative bg-white rounded-lg w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh] flex flex-col overflow-hidden"
        >
          <button
            aria-label="Close sermon"
            onClick={() => setOpen(false)}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 p-1 rounded-full bg-white text-gray-600 hover:text-black"
          >
            <X size={26} strokeWidth={3} />
          </button>
          <div className="overflow-y-auto overscroll-contain px-5 py-6 pr-14 sm:p-8 sm:pr-16">
            {SERMON.trim()
              .split("\n\n")
              .map((para, i) => (
                <p
                  key={i}
                  className={`mb-3 whitespace-pre-line break-words ${
                    i < 4
                      ? "text-lg sm:text-xl font-bold"
                      : /^(ENGLISH|SVENSKA)/.test(para)
                      ? "mt-8 text-sm font-semibold text-gray-500"
                      : ""
                  }`}
                >
                  {para}
                </p>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SermonBanner;

const SERMON = `
WHY IS JESUS’ NAME CALLED “THE WORD OF GOD”?

VARFÖR KALLAS JESU NAMN FÖR ”GUDS ORD”?

And is ALL of Scripture “the Word of God”?

Och är ALL SKRIFT ”Guds Ord”?

⸻

1. INTRODUCTION / INLEDNING

ENGLISH – ABRAHAM

Without understanding the distinction between Jesus, the Word, and Scripture, it can be very challenging to establish our faith and defend it intellectually and logically.

SVENSKA – KATARINA

Utan att förstå skillnaden mellan Jesus, Ordet och Skriften kan det vara mycket svårt att förankra sin tro och försvara den intellektuellt och logiskt.

ENGLISH

Let’s take a look at Revelation 19:13:

“And he was clothed with a vesture dipped in blood: and his name is called THE WORD OF GOD.”

Who is this?

SVENSKA

Låt oss titta på Uppenbarelseboken 19:13:

”Och han var klädd i en mantel som var doppad i blod, och hans namn är GUDS ORD.”

Vem är detta?

ENGLISH

Just three verses later, Revelation 19:16 identifies Him as:

“King of kings, and Lord of lords.”

Clearly, this is our Lord Jesus. But why is He called THE WORD OF GOD?

SVENSKA

Bara tre verser senare, i Uppenbarelseboken 19:16, identifieras Han som:

”Konungarnas Konung och herrarnas Herre.”

Detta är uppenbarligen vår Herre Jesus. Men varför kallas Han GUDS ORD?

⸻

2. THE WORD BECAME FLESH / ORDET BLEV KÖTT

ENGLISH

John 1:14:

“And THE WORD was made flesh, and dwelt among us…”

So, the Word became flesh in Jesus?

Jesus said Himself:

“God is a Spirit: and they that worship him must worship him in spirit and in truth.” (John 4:24)

SVENSKA

Johannes 1:14:

”Och ORDET blev kött och bodde bland oss…”

Så Ordet blev kött i Jesus?

Jesus sade själv:

”Gud är en Ande, och de som tillber honom måste tillbe i ande och sanning.” (Johannes 4:24)

ENGLISH

Originally, God is not flesh. God is not human. But approximately 2,000 years ago, God, who is Spirit, became flesh. God became human.

Some religions find this difficult to believe: that God can choose to become like His creation. Yet this is central to the faith of believers!

SVENSKA

Ursprungligen är Gud inte kött. Gud är inte människa. Men för ungefär 2 000 år sedan blev Gud, som är Ande, kött. Gud blev människa.

Vissa religioner har svårt att tro detta: att Gud kan välja att bli lik sin skapelse. Ändå är detta centralt för de troendes tro!

⸻

3. GOD APPEARED TO ABRAHAM / GUD UPPENBARADE SIG FÖR ABRAHAM

ENGLISH

Is there any precedent for this?

In Genesis 18, long before the Son became flesh, God appeared to Abraham in the form of three men.

Abraham bowed before them and addressed them as Lord. They even ate the food Abraham prepared for them. (Genesis 18:1–8)

SVENSKA

Finns det något tidigare exempel på detta?

I Första Moseboken 18, långt innan Sonen blev kött, uppenbarade sig Gud för Abraham i form av tre män.

Abraham bugade sig inför dem och tilltalade dem som Herre. De åt till och med av maten som Abraham hade förberett åt dem. (1 Moseboken 18:1–8)

ENGLISH

Then the Father sent the other two — His Son and the Holy Spirit — as messengers.

The Hebrew word mal’akhim means messengers or envoys. The word appears throughout the Old Testament. It does not necessarily mean heavenly angels, although some English translations render it as angels in Genesis 19.

My understanding is that Yahweh sent two messengers, and both are addressed using the designation Adonai in the account.

SVENSKA

Sedan sände Fadern de två andra – sin Son och den Helige Ande – som budbärare.

Det hebreiska ordet mal’akhim betyder budbärare eller sändebud. Ordet förekommer genom hela Gamla testamentet. Det betyder inte nödvändigtvis himmelska änglar, även om vissa engelska översättningar återger det som änglar i Första Moseboken 19.

Min förståelse är att Yahweh sände två budbärare, och båda tilltalas med beteckningen Adonai i berättelsen.

ENGLISH

Just as John 3:16 tells us that God sent His only begotten Son, so that whoever believes in Him should receive eternal life.

Physical life is not the same as spiritual life. One exists in the visible universe; the other belongs to the invisible spiritual realm.

SVENSKA

Precis som Johannes 3:16 berättar att Gud sände sin enfödde Son, så att var och en som tror på Honom ska få evigt liv.

Fysiskt liv är inte samma sak som andligt liv. Det ena existerar i det synliga universum, det andra tillhör den osynliga andliga världen.

ENGLISH

Science tells us that approximately 95% of the universe consists of dark matter and dark energy, which are not directly observable in the same way as ordinary matter.

The life we receive through Christ is eternal life, which transcends our present physical existence.

SVENSKA

Vetenskapen visar att ungefär 95 procent av universum består av mörk materia och mörk energi, vilka inte är direkt observerbara på samma sätt som vanlig materia.

Det liv vi får genom Kristus är evigt liv, som sträcker sig bortom vår nuvarande fysiska existens.

ENGLISH

So, in Genesis 18, the Father appeared in human form and sent His Son and the Holy Spirit, also appearing in human form, towards Lot in Sodom and Gomorrah.

Lot also received the two messengers in Genesis 19 and addressed them as Lord. (Genesis 19:1–2)

SVENSKA

I Första Moseboken 18 uppenbarade sig alltså Fadern i mänsklig gestalt och sände sin Son och den Helige Ande, också i mänsklig gestalt, mot Lot i Sodom och Gomorra.

Lot tog också emot de två budbärarna i Första Moseboken 19 och tilltalade dem som Herre. (1 Moseboken 19:1–2)

⸻

4. DAVID’S PROPHECY / DAVIDS PROFETIA

ENGLISH

David also confirms this in Psalm 110:1.

There are two distinct designations for Lord in the Hebrew text:

“THE LORD (YAHWEH) said unto my Lord (ADONI), Sit thou at my right hand…”

The passage reveals two distinct persons: Yahweh and David’s Lord, who is given the position of authority at God’s right hand.

SVENSKA

David bekräftar också detta i Psalm 110:1.

I den hebreiska texten finns två olika beteckningar för Herre:

”HERREN (YAHWEH) sade till min Herre (ADONI): Sätt dig på min högra sida…”

Texten visar två åtskilda personer: Yahweh och Davids Herre, som får platsen av auktoritet vid Guds högra sida.

ENGLISH

Jesus confirmed this in John 5:22:

“For the Father judgeth no man, but hath committed all judgment unto the Son.”

The Father has delegated judgment to the Son. The Son is the one appointed to judge on the Day of Judgment!

SVENSKA

Jesus bekräftade detta i Johannes 5:22:

”Fadern dömer nämligen ingen, utan har överlämnat hela domen åt Sonen.”

Fadern har överlämnat domen till Sonen. Det är Sonen som ska döma på domens dag!

ENGLISH

As Daniel prophesied in Daniel 7:13–14, the Son of Man receives everlasting dominion, and all nations, peoples and languages are to serve Him.

So, God coming as Jesus approximately 2,000 years ago is not a novel or entirely unprecedented idea.

SVENSKA

Som Daniel profeterade i Daniel 7:13–14 får Människosonen ett evigt herravälde, och alla folk, nationer och språk ska tjäna Honom.

Att Gud kom som Jesus för ungefär 2 000 år sedan är alltså inte någon helt ny eller tidigare okänd idé.

⸻

5. JESUS IN THE OLD TESTAMENT / JESUS I GAMLA TESTAMENTET

ENGLISH

He appeared in the Old Testament to Abraham as three men.

He also appeared to the historical Babylonian king Nebuchadnezzar as the fourth man in the fiery furnace. Nebuchadnezzar described the fourth man as being like the Son of God. (Daniel 3:24–25)

SVENSKA

Han uppenbarade sig i Gamla testamentet för Abraham som tre män.

Han uppenbarade sig också för den historiske babyloniske kungen Nebukadnessar som den fjärde mannen i den brinnande ugnen. Nebukadnessar beskrev den fjärde mannen som lik en gudason. (Daniel 3:24–25)

ENGLISH

He also appeared to Joshua as the captain of the LORD’s host, and Joshua bowed down before Him. (Joshua 5:13–15)

SVENSKA

Han uppenbarade sig också för Josua som härhövitsmannen över HERRENS här, och Josua bugade sig inför Honom. (Josua 5:13–15)

ENGLISH

So, who is this Jesus?

This Son of Man whom we worship has a Spirit called THE WORD OF GOD.

Look at John 1:1:

“In the beginning was the Word, and the Word was with God, and the Word was God.”

SVENSKA

Så vem är denne Jesus?

Denne Människoson som vi tillber har en Ande som kallas GUDS ORD.

Se Johannes 1:1:

”I begynnelsen var Ordet, och Ordet var hos Gud, och Ordet var Gud.”

⸻

6. THE DIVINE NATURE / DEN GUDOMLIGA NATUREN

ENGLISH

A son of a dog is no less a dog than its parents.

Likewise, my sons are human because I am human. Why is it so difficult for many to understand that we are made in THEIR image? (Genesis 1:26–27)

SVENSKA

En hunds son är inte mindre hund än sina föräldrar.

På samma sätt är mina söner människor eftersom jag är människa. Varför är det så svårt för många att förstå att vi är skapade till DERAS avbild? (1 Moseboken 1:26–27)

ENGLISH

We have sons who are like us. Therefore, God’s only begotten Son is like His Father: the same divine nature and species — God.

God is not a personal name; God describes the divine nature.

SVENSKA

Vi får söner som är lika oss. Därför är Guds enfödde Son lik sin Fader: samma gudomliga natur och art – Gud.

Gud är inte ett personnamn; Gud beskriver den gudomliga naturen.

ENGLISH

There are three who share this divine nature: the Father, the Son and the Holy Spirit.

The third is described as the Holy Spirit, whom Paul also associates with the heavenly Jerusalem, which he calls the mother of us all.

SVENSKA

Det finns tre som delar denna gudomliga natur: Fadern, Sonen och den Helige Ande.

Den tredje beskrivs som den Helige Ande, som Paulus också förknippar med det himmelska Jerusalem, vilket han kallar vår allas moder.

ENGLISH

Galatians 4:26:

“But Jerusalem which is above is free, which is the mother of us all.”

Paul goes on to describe us as children of the free woman. (Galatians 4:22–31)

SVENSKA

Galaterbrevet 4:26:

”Men Jerusalem där ovan är fritt, och det är vår moder.”

Paulus fortsätter med att beskriva oss som barn till den fria kvinnan. (Galaterbrevet 4:22–31)

⸻

7. WHAT IS THE WORD OF GOD? / VAD ÄR GUDS ORD?

ENGLISH

Listen to Psalm 33:6:

“By the word of the LORD were the heavens made…”

Colossians confirms this:

By Him were ALL things created, both visible and invisible. (Colossians 1:16)

SVENSKA

Lyssna till Psalm 33:6:

”Genom HERRENS ord är himlarna gjorda…”

Kolosserbrevet bekräftar detta:

Genom Honom har ALLT blivit skapat, både det synliga och det osynliga. (Kolosserbrevet 1:16)

ENGLISH

The best way to understand a spirit, whether your spirit or God’s Spirit, is to recognise that spirits belong to the invisible spiritual realm.

The Word of the Lord is the name of the ultimate power from which all spiritual power and, ultimately, all visible creation comes.

SVENSKA

Det bästa sättet att förstå en ande, vare sig det är din egen ande eller Guds Ande, är att inse att andar tillhör den osynliga andliga världen.

HERRENS Ord är namnet på den yttersta kraft från vilken all andlig kraft och ytterst hela den synliga skapelsen kommer.

ENGLISH

Consider Einstein’s famous equation:

E = mc²

Energy equals mass multiplied by the speed of light squared.

This equation establishes the equivalence of mass and energy and demonstrates that they can be converted into one another.

In other words, mass and energy are fundamentally related.

SVENSKA

Tänk på Einsteins berömda ekvation:

E = mc²

Energi är lika med massa multiplicerad med ljusets hastighet i kvadrat.

Denna ekvation fastställer att massa och energi är likvärdiga och kan omvandlas till varandra.

Med andra ord är massa och energi fundamentalt sammankopplade.

ENGLISH

The ultimate power from which all things originate is THE WORD OF GOD, also described as the power of God.

John 1:4–5:

“In him was life; and the life was the light of men. And the light shineth in darkness…”

SVENSKA

Den yttersta kraft från vilken allting har sitt ursprung är GUDS ORD, som också beskrivs som Guds kraft.

Johannes 1:4–5:

”I honom var liv, och livet var människornas ljus. Och ljuset lyser i mörkret…”

⸻

8. THE FIRST LIGHT / DET FÖRSTA LJUSET

ENGLISH

The first light that manifested in Genesis was not the Sun. The Sun is not introduced until Genesis 1:14–18.

The first light was the light commanded by God at creation:

“And God said, Let there be light: and there was light.” (Genesis 1:3)

SVENSKA

Det första ljuset som manifesterades i Första Moseboken var inte solen. Solen introduceras inte förrän i Första Moseboken 1:14–18.

Det första ljuset var det ljus som Gud befallde fram vid skapelsen:

”Och Gud sade: Varde ljus! Och det vart ljus.” (1 Moseboken 1:3)

ENGLISH

The cosmic microwave background is the observable afterglow from the early universe, providing scientific evidence of the universe’s hot, dense beginning.

In Job 38:12, God speaks of commanding the morning and causing the dayspring to know its place.

SVENSKA

Den kosmiska bakgrundsstrålningen är den observerbara efterglöden från universums tidiga historia och utgör vetenskapliga belägg för att universum började i ett varmt och tätt tillstånd.

I Job 38:12 talar Gud om hur Han befaller morgonen och låter gryningen veta sin plats.

ENGLISH

The invisible Word of the Lord manifested as visible light, just as He — THE WORD — later manifested as flesh.

This is why Colossians 1:15 calls Him:

“The firstborn of every creature.”

SVENSKA

Det osynliga HERRENS ORD manifesterades som synligt ljus, precis som Han – ORDET – senare manifesterades som kött.

Det är därför Kolosserbrevet 1:15 kallar Honom:

”Den förstfödde före allt skapat.”

ENGLISH

His Spirit, THE WORD, is eternal. His manifestation in the flesh, Jesus, was human.

Paul tells the Philippians that Jesus, having humbled Himself and become obedient unto death, was highly exalted by God and given a name above every name. (Philippians 2:5–11)

SVENSKA

Hans Ande, ORDET, är evig. Hans manifestation i köttet, Jesus, var mänsklig.

Paulus berättar för filipperna att Jesus, efter att ha ödmjukat sig själv och blivit lydig ända till döden, blev högt upphöjd av Gud och fick ett namn över alla namn. (Filipperbrevet 2:5–11)

ENGLISH

So we worship Jesus, the Son of Man, even as we worship GOD THE SON — THE WORD OF GOD.

SVENSKA

Därför tillber vi Jesus, Människosonen, samtidigt som vi tillber GUD SONEN – GUDS ORD.

⸻

9. JESUS IS PRESENT THROUGH HIS WORD AND SPIRIT / JESUS ÄR NÄRVARANDE GENOM SITT ORD OCH SIN ANDE

ENGLISH

Jesus said:

“For where two or three are gathered together in my name, there am I in the midst of them.” (Matthew 18:20)

Do we see a physical Jesus standing among us? No.

He is present with us in the Spirit because we gather in His name.

His name is THE WORD OF GOD.

SVENSKA

Jesus sade:

”Ty där två eller tre är samlade i mitt namn, där är jag mitt ibland dem.” (Matteus 18:20)

Ser vi en fysisk Jesus stå mitt ibland oss? Nej.

Han är närvarande hos oss i Anden eftersom vi samlas i Hans namn.

Hans namn är GUDS ORD.

ENGLISH

Consider these scriptures:

• THE WORD is eternal and established forever in heaven — Psalm 119:89.
• THE WORD is the sword of the Spirit — Ephesians 6:17.
• THE GOSPEL is the power of God unto salvation to everyone who believes — Romans 1:16.
• THE WORD is both Lord and God, sharing the same divine nature as His Father — John 1:1; John 20:28.

SVENSKA

Tänk på dessa bibelställen:

• ORDET är evigt och fastställt för alltid i himlen – Psalm 119:89.
• ORDET är Andens svärd – Efesierbrevet 6:17.
• EVANGELIET är Guds kraft till frälsning för var och en som tror – Romarbrevet 1:16.
• ORDET är både Herre och Gud och delar samma gudomliga natur som sin Fader – Johannes 1:1; Johannes 20:28.

ENGLISH

I have no idea where people get the idea that Jesus saves without His Spirit, THE WORD OF GOD, represented through the Holy Spirit. (John 15:26)

Jesus said in John 3:5 that everyone who is born again spiritually must be born of water and the Spirit.

Water is an alias of THE WORD.

SVENSKA

Jag har ingen aning om varifrån människor får uppfattningen att Jesus frälser utan sin Ande, GUDS ORD, som representeras genom den Helige Ande. (Johannes 15:26)

Jesus sade i Johannes 3:5 att var och en som föds på nytt andligen måste födas av vatten och Ande.

Vatten är en benämning på ORDET.

ENGLISH

No man can come to Jesus except through THE WORD (the Gospel) and the Holy Spirit.

You can pray in the name of Jesus all you like, but without the name of the Lord Jesus — THE WORD OF GOD — Satan will defeat you, as the sons of Sceva discovered. (Acts 19:13–16)

They invoked His name but had no relationship with Him or His power.

SVENSKA

Ingen människa kan komma till Jesus utom genom ORDET (evangeliet) och den Helige Ande.

Du kan be i Jesu namn hur mycket du vill, men utan Herren Jesu namn – GUDS ORD – kommer Satan att besegra dig, precis som trollkarlarnas söner i Skeva fick erfara. (Apostlagärningarna 19:13–16)

De åberopade Hans namn men hade ingen relation till Honom eller Hans kraft.

ENGLISH

There are many people called Jesus.

But there is only one name given under heaven whereby we must be saved — the name of Jesus Christ. (Acts 4:10–12)

His name is called THE WORD OF GOD. (Revelation 19:13)

SVENSKA

Det finns många människor som heter Jesus.

Men det finns bara ett namn som har getts under himlen genom vilket vi måste bli frälsta – Jesu Kristi namn. (Apostlagärningarna 4:10–12)

Hans namn kallas GUDS ORD. (Uppenbarelseboken 19:13)

⸻

10. IS ALL SCRIPTURE THE WORD OF GOD? / ÄR ALL SKRIFT GUDS ORD?

ENGLISH

Lastly, what is the Word of God?

Is it simply Scripture?

Yes and no.

Eight scriptures confirm the principle:

“In the mouth of two or more witnesses, every word of God is established.”

SVENSKA

Slutligen, vad är Guds Ord?

Är det helt enkelt Skriften?

Ja och nej.

Åtta bibelställen bekräftar principen:

”Genom två eller tre vittnens utsaga ska varje sak avgöras.”

ENGLISH

There are more than 258,000 confirmations throughout the Bible’s 66 books, written by approximately 40 independent witnesses over many centuries.

These confirmations collectively establish THE WORD OF GOD.

SVENSKA

Det finns fler än 258 000 bekräftelser genom Bibelns 66 böcker, skrivna av ungefär 40 oberoende vittnen under många århundraden.

Dessa bekräftelser utgör tillsammans GUDS ORD.

ENGLISH

But this Word was confirmed long before the earth or a single Scripture was written.

Psalm 119:89:

“For ever, O LORD, thy word is settled in heaven.”

Settled by whom?

It takes two to agree and settle.

SVENSKA

Men detta Ord bekräftades långt innan jorden eller en enda Skrift hade blivit nedskriven.

Psalm 119:89:

”För evigt, HERRE, står ditt ord fast i himlen.”

Fastställt av vem?

Det krävs två för att vara överens och fastställa en sak.

ENGLISH

Jesus confirmed in John 8:16–18 that He and His Father bear witness together.

The Word was established eternally, before its manifestation in creation and before it was recorded in Scripture.

SVENSKA

Jesus bekräftade i Johannes 8:16–18 att Han och Hans Fader vittnar tillsammans.

Ordet var fastställt i evighet, före sin manifestation i skapelsen och innan det nedtecknades i Skriften.

⸻

11. THE WATER AND THE SPIRIT / VATTNET OCH ANDEN

ENGLISH

In Genesis 1:2, the Spirit of God moved upon the face of the waters.

The Spirit moves upon THE WATERS. Water is an alias of THE WORD.

SVENSKA

I Första Moseboken 1:2 rörde sig Guds Ande över vattnets yta.

Anden rör sig över VATTNET. Vatten är en benämning på ORDET.

ENGLISH

God said:

“Before I formed thee in the belly I knew thee.” (Jeremiah 1:5)

Your spirit is eternal. You can grow your spirit by feeding on THE WORD.

It is a mind that can function independently in heaven.

SVENSKA

Gud sade:

”Innan jag formade dig i moderlivet utvalde jag dig.” (Jeremia 1:5)

Din ande är evig. Du kan låta din ande växa genom att livnära dig på ORDET.

Det är ett sinne som kan fungera självständigt i himlen.

ENGLISH

This is why the apostle Peter said:

“As newborn babes, desire the sincere milk of the word, that ye may grow thereby.” (1 Peter 2:2)

A child cannot grow into maturity without first receiving milk and eventually progressing to solid food.

Similarly, THE WORD is milk and meat for our spirits.

SVENSKA

Det är därför aposteln Petrus sade:

”Liksom nyfödda barn ska ni längta efter den rena andliga mjölken, så att ni genom den växer upp till frälsning.” (1 Petrusbrevet 2:2)

Ett barn kan inte växa till mognad utan att först få mjölk och så småningom gå vidare till fast föda.

På samma sätt är ORDET mjölk och fast föda för våra andar.

ENGLISH

Paul also speaks of moving from milk to meat as we mature spiritually. (Hebrews 5:12–14)

SVENSKA

Paulus talar också om att gå från mjölk till fast föda när vi mognar andligen. (Hebreerbrevet 5:12–14)

⸻

CLOSING / AVSLUTNING

ENGLISH – ABRAHAM & KATARINA

Thank you for listening.

SVENSKA – ABRAHAM & KATARINA

Tack för att ni har lyssnat.

⸻

ABRAHAM & KATARINA

TheWisdomRoom.net
`;
