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
        dir="ltr"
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
          dir="ltr"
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
                    i < 2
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
GOD’S WORD: UNDERSTANDING ITS POWER

GUDS ORD: ATT FÖRSTÅ DESS KRAFT

ENGLISH

Delight yourself in the world, and he shall grant you the desires of your heart. [Psalm 37:4]

SVENSKA

Ha din glädje i världen, så ska han ge dig vad ditt hjärta begär. [Psaltaren 37:4]

⸻

ENGLISH

The Word of God is sharper than any two-edged sword, dividing between soul and spirit. It is mental and it is spiritual. It is the sword of the Spirit, which is the Word of God. [Hebrews 4:12; Ephesians 6:17]

The Word of God is also called the power of God. God loves His Word, and when you love God’s Word, He grants you the desires of your heart.

It is the most important thing to Him: His Word. But it is sad that in the church community we do not fully understand what the Word of God is.

SVENSKA

Guds ord är skarpare än något tveeggat svärd och tränger igenom så att det skiljer mellan själ och ande. Det är både mentalt och andligt. Det är Andens svärd, som är Guds ord. [Hebreerbrevet 4:12; Efesierbrevet 6:17]

Guds ord kallas också Guds kraft. Gud älskar sitt ord, och när du älskar Guds ord ger han dig vad ditt hjärta begär.

Det är det viktigaste för honom: hans ord. Men det är sorgligt att vi inom kyrkan inte fullt ut förstår vad Guds ord är.

⸻

ENGLISH

Jesus said to the Pharisees that they did not understand the difference between the Word of God and the Scriptures. He said this because they did not know the Scriptures or the power of God. [Matthew 22:29]

The Word of God is not just the Scriptures. The Word of God is found in the Scriptures.

SVENSKA

Jesus sa till fariséerna att de inte förstod skillnaden mellan Guds ord och Skrifterna. Han sa detta eftersom de inte kände Skrifterna eller Guds kraft. [Matteusevangeliet 22:29]

Guds ord är inte bara Skrifterna. Guds ord finns i Skrifterna.

THE TWO-WITNESS PRINCIPLE

PRINCIPEN OM TVÅ VITTNEN

ENGLISH

What do the Scriptures say? In the mouth of two or more witnesses, every word of God is established. [Deuteronomy 19:15; Matthew 18:16; 2 Corinthians 13:1]

When you go to court to bring evidence about a case, and there is no DNA evidence, every court in the world relies on witnesses. If two people saw a crime, they can verify that it actually happened. The same applies to an accident or an insurance claim.

It is not simply your word against someone else’s word. It is what has been confirmed by a second witness.

SVENSKA

Vad säger Skrifterna? Genom två eller fler vittnens utsagor ska varje ord från Gud fastställas. [5 Moseboken 19:15; Matteusevangeliet 18:16; 2 Korinthierbrevet 13:1]

När du går till domstol för att lägga fram bevis i ett mål och det inte finns något DNA-bevis, förlitar sig domstolar på vittnen. Om två personer såg ett brott kan de bekräfta att det verkligen inträffade. Detsamma gäller en olycka eller ett försäkringsärende.

Det handlar inte bara om ditt ord mot någon annans ord. Det handlar om vad som har bekräftats av ett andra vittne.

⸻

ENGLISH

Every court in the world has the two-witness rule. The same rule applies in heaven’s court.

Long before the Earth was made, and long before heaven was made, God’s Word was already established.

Psalm 119:89 says: “For ever, O LORD, thy word is settled in heaven.”

What does it mean to settle something? A settlement is an agreement between two people. The Word of God is witnessed in heaven and settled in heaven.

SVENSKA

Varje domstol i världen har principen om två vittnen. Samma princip gäller i himlens domstol.

Långt innan jorden skapades, och långt innan himlen skapades, var Guds ord redan fastställt.

Psaltaren 119:89 säger att för evigt, Herre, står ditt ord fast i himlen.

Vad innebär det att något är fastställt? En överenskommelse är en uppgörelse mellan två personer. Guds ord bevittnas i himlen och är fastställt där.

⸻

ENGLISH

So how can the Scriptures simply be the Word of God if the Word of God was settled in heaven long before creation?

Listen to what I said earlier: in the mouth of two or more witnesses, every word of God is established.

The Bible, the Scriptures, and the Word of God are not the same thing. Jesus said there was a difference between the Scriptures and the power of God.

The Word of God is the power of God.

SVENSKA

Hur kan då Skrifterna helt enkelt vara Guds ord, om Guds ord var fastställt i himlen långt före skapelsen?

Lyssna på vad jag sa tidigare: genom två eller fler vittnen ska varje ord från Gud fastställas.

Bibeln, Skrifterna och Guds ord är inte samma sak. Jesus sa att det fanns en skillnad mellan Skrifterna och Guds kraft.

Guds ord är Guds kraft.

⸻

ENGLISH

Ladies and gentlemen, the Word of God is not just the Scriptures, but the confirmation of the Scriptures.

There are 259,000 confirmations through the two-witness principle, where two or more of the 40 different writers of the Bible’s 66 books confirmed the same thing over a period of 1,850 years.

That is the Word of God.

SVENSKA

Mina damer och herrar, Guds ord är inte bara Skrifterna, utan också bekräftelsen av Skrifterna.

Det finns 259 000 bekräftelser genom tvåvittnesprincipen, där två eller fler av de 40 olika författarna till Bibelns 66 böcker har bekräftat samma sak under en period av 1 850 år.

Det är Guds ord.

⸻

ENGLISH

Jesus spoke about Moses. He said that Moses gave certain instructions because of the hardness of people’s hearts. Jesus said: “From the beginning it was not so.” [Matthew 19:8]

Jesus was showing that there are things written in the Scriptures because of the hardness of people’s hearts, but they were not like that from the beginning.

Paul also makes distinctions in his writings, saying on several occasions: “This I say, not the Lord.” [1 Corinthians 7:6, 12, 25]

SVENSKA

Jesus talade om Mose. Han sa att Mose gav vissa instruktioner på grund av människornas hårda hjärtan. Jesus sa: ”Så var det inte från början.” [Matteusevangeliet 19:8]

Jesus visade att det finns saker i Skrifterna som skrevs på grund av människornas hårda hjärtan, men så var det inte från början.

Paulus gör också skillnader i sina skrifter och säger vid flera tillfällen: ”Detta säger jag, inte Herren.” [1 Korinthierbrevet 7:6, 12, 25]

⸻

ENGLISH

John 1:1 says: “In the beginning was the Word, and the Word was with God, and the Word was God.”

All 259,000 confirmations, from Moses all the way through to John in Revelation, are the Word of God.

The Word of God is confirmed by two or more witnesses. It is not sufficient to read a Scripture and simply say, “That is God’s Word.” If you cannot find a second Scripture to confirm that word, there is no power behind it.

SVENSKA

Johannes 1:1 säger: ”I begynnelsen var Ordet, och Ordet var hos Gud, och Ordet var Gud.”

Alla 259 000 bekräftelser, från Mose ända fram till Johannes i Uppenbarelseboken, är Guds ord.

Guds ord bekräftas av två eller fler vittnen. Det räcker inte att läsa ett bibelställe och bara säga: ”Det där är Guds ord.” Om du inte kan hitta ett andra bibelställe som bekräftar det ordet, finns det ingen kraft bakom det.

SPEAKING THE WORD INTO YOUR CIRCUMSTANCES

ATT TALA ORDET IN I DINA OMSTÄNDIGHETER

ENGLISH

A while ago, my son Zion had an injury in his foot. He is right-footed and plays football with his right foot. For several months, two or three months throughout the summer, his right foot was hurting, so he learned to play football with his left foot.

It went on for quite a while. To be honest, I was a little concerned. I expected it to go away, but I think it lasted about six to eight weeks.

During that period, God said to me: “Speak to his foot. Tell Zion that by My wounds, he is healed.”

So I went to Zion and said, “By My wounds, you are healed.”

He just looked at me, and I did not understand what the Lord was saying.

SVENSKA

För en tid sedan skadade min son Zion sin fot. Han är högerfotad och spelar fotboll med höger fot. Under flera månader, två eller tre månader under sommaren, hade han ont i höger fot, så han lärde sig att spela fotboll med vänster fot.

Det pågick ganska länge. För att vara ärlig var jag lite orolig. Jag trodde att det skulle gå över, men jag tror att det varade i ungefär sex till åtta veckor.

Under den perioden sa Gud till mig: ”Tala till hans fot. Säg till Zion att genom mina sår är han helad.”

Så jag gick till Zion och sa: ”Genom mina sår är du helad.”

Han tittade bara på mig, och jag förstod inte vad Herren menade.

⸻

ENGLISH

When we read Genesis 1, where it says, “In the beginning,” and God said, “Let there be light,” this is not how it is written in Hebrew according to my understanding. God declared: “Light, become!” It was a command.

How do we know it was a command?

Job 38:12 says: “Where were you when I commanded the morning to appear?” [Job 38:12]

Who is the light?

John 1:4 says that in Him was life, and the life was the light of men.

SVENSKA

När vi läser Första Moseboken 1, där det står: ”I begynnelsen”, och Gud sa: ”Varde ljus”, är detta inte hur det är skrivet på hebreiska enligt min förståelse. Gud förklarade: ”Ljus, bli till!” Det var en befallning.

Hur vet vi att det var en befallning?

Job 38:12 säger: ”Var det du som befallde morgonen att träda fram?” [Job 38:12]

Vem är ljuset?

Johannes 1:4 säger att i honom var liv, och livet var människornas ljus.

⸻

ENGLISH

The universe started with light. We call it the cosmic microwave background, which became visible approximately 380,000 years after the Big Bang.

That light that manifested was Christ manifested as the light, from which all the energy that creates mass came.

As you know, Einstein’s law of relativity says that energy equals mass times the speed of light squared: E = mc².

It takes a great amount of energy to make a very small amount of mass. But the equivalent mass can become energy, and energy can become mass. That is exactly what happened.

SVENSKA

Universum började med ljus. Vi kallar det den kosmiska mikrovågsbakgrundsstrålningen, som blev synlig ungefär 380 000 år efter Big Bang.

Det ljus som manifesterades var Kristus manifesterad som ljuset, från vilket all den energi som skapar massa kom.

Som ni vet säger Einsteins relativitetsteori att energi är lika med massa gånger ljusets hastighet i kvadrat: E = mc².

Det krävs en enorm mängd energi för att skapa en mycket liten mängd massa. Men motsvarande massa kan bli energi, och energi kan bli massa. Det är precis vad som hände.

⸻

ENGLISH

The whole universe came from the energy of that manifestation.

When God spoke, we call it the Big Bang. We can even listen to the sound associated with that light. When you transfer the waves of the cosmic microwave background into radio waves, you can hear a sound. It is a kind of roaring sound.

That was the first sound: God commanded and spoke, and the light manifested.

The light manifested, and this is confirmation through Moses, through Job, and through John.

SVENSKA

Hela universum kom från energin i denna manifestation.

När Gud talade kallar vi det Big Bang. Vi kan till och med lyssna på ljudet som är förknippat med detta ljus. När man omvandlar vågorna från den kosmiska mikrovågsbakgrundsstrålningen till radiovågor kan man höra ett ljud. Det är ett slags dånande ljud.

Det var det första ljudet: Gud befallde och talade, och ljuset manifesterades.

Ljuset manifesterades, och detta är en bekräftelse genom Mose, genom Job och genom Johannes.

⸻

ENGLISH

So when God was asking me to command, He was showing me that there is a Scripture that He has preached to the entire world. He is saying: declare it to the Earth, declare it to your situation, command the Word.

The Word of God is like a hammer that breaks rocks. The Word of God is a sword. It is supposed to be used. It is supposed to be spoken into your situation. [Jeremiah 23:29; Ephesians 6:17]

SVENSKA

När Gud bad mig att befalla visade han mig att det finns ett Skriftställe som han har förkunnat för hela världen. Han säger: Förkunna det för jorden, förkunna det för dina omständigheter, befalla Ordet.

Guds ord är som en hammare som krossar klippor. Guds ord är ett svärd. Det är till för att användas. Det ska talas in i dina omständigheter. [Jeremia 23:29; Efesierbrevet 6:17]

⸻

ENGLISH

I spoke to Zion’s leg: “By the wounds of Christ, you are healed.”

To be honest, I had heard this Scripture many times in churches, but I had never understood the connection between Christ being wounded and us being healed.

I had never really understood how that made any sense. It was not a Scripture I used to use.

But when I said it, I expected to find a second Scripture.

It is written in Isaiah: “By His wounds you are healed.” [Isaiah 53:5; 1 Peter 2:24]

SVENSKA

Jag talade till Zions ben: ”Genom Kristi sår är du helad.”

För att vara ärlig hade jag hört detta bibelställe många gånger i kyrkor, men jag hade aldrig förstått sambandet mellan att Kristus blev sårad och att vi blir helade.

Jag hade aldrig riktigt förstått hur det kunde hänga ihop. Det var inte ett bibelställe som jag brukade använda.

Men när jag sa det förväntade jag mig att hitta ett andra bibelställe.

Det står i Jesaja: ”Genom hans sår är ni helade.” [Jesaja 53:5; 1 Petrusbrevet 2:24]

⸻

ENGLISH

That is an eternal Word, ladies and gentlemen.

This Word was already written in heaven long before Jesus died. That is why I quoted it. It was not just prophecy. It is something that had already happened.

When you go to the book of Revelation, it speaks about the Lamb that was slain from the foundation of the world. [Revelation 13:8]

So Christ had to suffer from the beginning.

SVENSKA

Det är ett evigt ord, mina damer och herrar.

Detta ord var redan skrivet i himlen långt innan Jesus dog. Det är därför jag citerade det. Det var inte bara en profetia. Det är något som redan hade hänt.

När du går till Uppenbarelseboken står det om Lammet som blev slaktat från världens grundläggning. [Uppenbarelseboken 13:8]

Alltså måste Kristus ha lidit från begynnelsen.

⸻

ENGLISH

Where did this happen? Where is it written?

When you go to Genesis 1, what does it say? There was darkness over the waters, and the Spirit of God moved upon the waters. [Genesis 1:2]

There was a death.

The water is a symbol of Christ. Christ Himself is the water of life. He said, “If you drink my water…” The water is a symbol of the Word.

Remember, the Word of God is eternal.

SVENSKA

Var hände detta? Var står det skrivet?

När du går till Första Moseboken 1, vad står det då? Det var mörker över vattnet, och Guds Ande rörde sig över vattnet. [Första Moseboken 1:2]

Det fanns en död.

Vattnet är en symbol för Kristus. Kristus själv är livets vatten. Han sa: ”Om du dricker av mitt vatten …” Vattnet är en symbol för Ordet.

Kom ihåg att Guds ord är evigt.

SOUL, SPIRIT AND BODY

SJÄL, ANDE OCH KROPP

ENGLISH

The soul of the Word, when God became flesh and the Word became flesh, is Jesus. Jesus manifested as a man. He is called the Son of Man.

That is the soul. It is the part that makes you unique.

Your spirit is similar to how angels have spirits. Your emotions are similar to how animals have emotions. But your soul – the power to decide, reason, think and judge – is what makes us like Christ.

We are made in their image. [Genesis 1:26–27]

SVENSKA

Ordets själ, när Gud blev kött och Ordet blev kött, är Jesus. Jesus manifesterades som en människa. Han kallas Människosonen.

Det är själen. Det är den som gör dig unik.

Din ande liknar änglarnas andar. Dina känslor liknar djurens känslor. Men din själ – förmågan att fatta beslut, resonera, tänka och döma – är det som gör oss lika Kristus.

Vi är skapade till deras avbild. [Första Moseboken 1:26–27]

⸻

ENGLISH

They have three, and we have three parts: spirit, mind, conscious mind and emotions.

The spirit of the Earth leads us. Ecclesiastes chapter 3, verses 20–21, speaks about the spirit of the flesh returning to the Earth. [Ecclesiastes 3:19–21]

The spirit of the Earth is in both humans and animals. Emotionally, we come from the Earth. Spiritually, your spirit comes from heaven.

But your soul is your real self, your real identity. That can change when you are born again in spirit. You can use your spirit to redefine who you are. You can grow in spirit as much as you want.

SVENSKA

De har tre, och vi har tre delar: ande, sinne, medvetet sinne och känslor.

Jordens ande leder oss. Predikaren 3:20–21 talar om köttets ande som återvänder till jorden. [Predikaren 3:19–21]

Jordens ande finns både hos människor och djur. Känslomässigt kommer vi från jorden. Andligt kommer din ande från himlen.

Men din själ är ditt verkliga jag, din verkliga identitet. Den kan förändras när du blir född på nytt i anden. Du kan använda din ande för att omdefiniera vem du är. Du kan växa i anden så mycket du vill.

⸻

ENGLISH

It is about the Word. Just as a newborn baby desires the sincere milk of God’s Word, you need to grow. [1 Peter 2:2]

When I spoke to Zion’s foot after several weeks, some of you might think it was coincidence or whatever. That does not matter. The point is that you speak your faith. You speak the Word of God into your environment.

That is what it is for.

It is not just about thinking about it. It is not just about meditating on the Word. You need to explore the power of God in your personal life by speaking it.

SVENSKA

Det handlar om Ordet. Precis som ett nyfött barn längtar efter den rena mjölken i Guds ord behöver du växa. [1 Petrusbrevet 2:2]

När jag talade till Zions fot efter flera veckor kanske några av er tänker att det var en tillfällighet eller vad som helst. Det spelar ingen roll. Poängen är att du talar ut din tro. Du talar Guds ord in i din omgivning.

Det är vad det är till för.

Det handlar inte bara om att tänka på det. Det handlar inte bara om att meditera över Ordet. Du behöver utforska Guds kraft i ditt personliga liv genom att tala ut det.

⸻

ENGLISH

It is a sword from the invisible world, the spiritual world.

It is not enough just to read the Bible. It is important, but you must also find two confirmations in the Bible.

You can use Google. You can use ChatGPT to find confirmations, so that when you speak the Word, you know what you are speaking.

The Scripture says: “My word shall not return unto me void, but it shall accomplish that which I have set it to do.” [Isaiah 55:11]

SVENSKA

Det är ett svärd från den osynliga världen, den andliga världen.

Det räcker inte att bara läsa Bibeln. Det är viktigt, men du måste också hitta två bekräftelser i Bibeln.

Du kan använda Google. Du kan använda ChatGPT för att hitta bekräftelser, så att du vet vad du talar när du förkunnar Ordet.

Skriften säger: ”Mitt ord ska inte vända tillbaka till mig förgäves, utan det ska utföra det som jag har bestämt att det ska göra.” [Jesaja 55:11]

⸻

ENGLISH

Christians, you need to speak the confirmation of the Word into your personal lives, into your environment, over your children, over your work and over everything that relates to you.

You have to command it.

“Command Me!” [Isaiah 45:11]

There are several Scriptures that tell you to command the Word in your lives.

This is the power of God.

Find two Scriptures. Look at the 40 different writers over 1,850 years and the 259,000 confirmations. These confirmations are based on the same principle as cross-references.

SVENSKA

Kristna, ni behöver tala ut det bekräftade Ordet i era personliga liv, i er omgivning, över era barn, över ert arbete och över allt som berör er.

Ni måste befalla det.

”Befall mig!” [Jesaja 45:11]

Det finns flera bibelställen som säger att ni ska befalla Ordet i era liv.

Detta är Guds kraft.

Hitta två bibelställen. Se på de 40 olika författarna under 1 850 år och de 259 000 bekräftelserna. Dessa bekräftelser bygger på samma princip som korsreferenser.

⸻

ENGLISH

And I will show you, as I said, that this Word was written a long time ago.

Christ was slain at the cross when He was in darkness. Darkness was a separation from the Father until God brought Him back.

That is why it says Christ was slain from the foundation of the world.

SVENSKA

Och jag ska visa er, som jag sa, att detta ord var skrivet för mycket länge sedan.

Kristus blev slaktad på korset när han befann sig i mörker. Mörkret var en separation från Fadern, tills Gud förde honom tillbaka.

Det är därför det står att Kristus blev slaktad från världens grundläggning.

⸻

ENGLISH

There is also a Scripture in John 1:3 that says all things were made by Him, and without Him was nothing made that was made. This includes both visible and invisible things. [John 1:3; Colossians 1:16]

Everything was made.

What does that mean?

Remember what I said about energy becoming mass. God had to take from His Son to produce the visible universe and the invisible universe.

Christ was wounded for our existence. It goes beyond just transgression.

You are a product of the energy that comes from Christ.

SVENSKA

Det finns också ett bibelställe i Johannes 1:3 som säger att allt blev till genom honom och att ingenting av det som har blivit till blev till utan honom. Detta omfattar både det synliga och det osynliga. [Johannes 1:3; Kolosserbrevet 1:16]

Allt blev skapat.

Vad betyder det?

Kom ihåg vad jag sa om att energi blir massa. Gud var tvungen att ta från sin Son för att frambringa det synliga universum och det osynliga universum.

Kristus blev sårad för att vi skulle kunna existera. Det handlar om mer än bara överträdelser.

Du är en produkt av den energi som kommer från Kristus.

⸻

ENGLISH

That is why the Scripture says all things were made by Him, and that everything, visible and invisible, came from Him.

The wounds of Christ, the Spirit of Christ, are important because Christ is the Word of God, the Spirit. He became human.

It is almost like me talking about separating your spirit from your soul. Your spirit is born again, but your soul needs to grow in the Word of God.

SVENSKA

Det är därför Skriften säger att allt skapades genom honom och att allt, både synligt och osynligt, kom från honom.

Kristi sår och Kristi Ande är viktiga eftersom Kristus är Guds ord, Anden. Han blev människa.

Det är nästan som när jag talar om att skilja din ande från din själ. Din ande blir född på nytt, men din själ behöver växa i Guds ord.

⸻

ENGLISH

It is the same thing. That is why He calls Himself the Son of Man. He has a soul.

In fact, that soul had to be glorified to the same status as His Spirit.

When you read Philippians chapter 2, it says that God highly exalted Him and gave Him a name above all names. [Philippians 2:9–11]

What is He talking about?

God had to exalt His soul because He was Spirit.

SVENSKA

Det är samma sak. Det är därför han kallar sig Människosonen. Han har en själ.

Faktum är att den själen behövde bli förhärligad till samma status som hans Ande.

När du läser Filipperbrevet 2 står det att Gud upphöjde honom över allting och gav honom ett namn över alla namn. [Filipperbrevet 2:9–11]

Vad handlar det om?

Gud behövde upphöja hans själ eftersom han var Ande.

⸻

ENGLISH

Remember what I said about restoring your glory as it was from the beginning. Christ was already glorified in His Spirit.

We saw this even when Moses and Elijah appeared at the Transfiguration. You saw Him in His glory. He had not died yet. His Spirit was already glorified. [Matthew 17:1–8]

We have to remember that Christ is a Spirit.

That is why 1 Corinthians 15:45 says that Christ is a life-giving Spirit.

SVENSKA

Kom ihåg vad jag sa om att återställa din härlighet till det tillstånd den hade från begynnelsen. Kristus var redan förhärligad i sin Ande.

Vi såg detta även när Mose och Elia visade sig vid förklaringen på berget. Vi såg honom i hans härlighet. Han hade ännu inte dött. Hans Ande var redan förhärligad. [Matteusevangeliet 17:1–8]

Vi måste komma ihåg att Kristus är en Ande.

Det är därför det står i 1 Korinthierbrevet 15:45 att Kristus är en livgivande ande.

⸻

ENGLISH

He came to give life to our dead spirit.

When did our spirits die?

Genesis 2:17 says that the day you eat of it, you shall surely die.

This is confirmed in 1 Corinthians 15:22, where it says that in Adam we all died. [Genesis 2:17; 1 Corinthians 15:22]

Adam died the day he ate that food. He died spiritually, not physically. Spiritually, we all died.

SVENSKA

Han kom för att ge liv åt vår döda ande.

När dog våra andar?

Första Moseboken 2:17 säger att den dag du äter av det ska du sannerligen dö.

Detta bekräftas i 1 Korinthierbrevet 15:22, där det står att vi alla dog i Adam. [Första Moseboken 2:17; 1 Korinthierbrevet 15:22]

Adam dog den dag han åt av den frukten. Han dog andligt, inte fysiskt. Andligt sett dog vi alla.

⸻

ENGLISH

What does that mean?

It is the same death that came upon Christ in the beginning, where He was separated from His Father. He was slain because of us, because of the sin of the first world.

You can read the story of how the old world was destroyed. It was a symbol of Christ dying from the foundation of this new world.

In the same way, we died in Adam. We were separated.

SVENSKA

Vad betyder det?

Det är samma död som kom över Kristus i begynnelsen, när han skildes från sin Fader. Han blev slaktad för vår skull, på grund av den första världens synd.

Du kan läsa berättelsen om hur den gamla världen dödades. Det var en symbol för Kristus som dog från grundläggningen av denna nya värld.

På samma sätt dog vi i Adam. Vi blev åtskilda.

⸻

ENGLISH

Remember that Genesis 2:7 says that man, who already existed, became a living soul.

So what was man in the first instance, before he became spirit and soul?

Genesis 1:27 says that God made man in His own image.

The first man was not made in their image. He was not three parts; he was one.

SVENSKA

Kom ihåg att Första Moseboken 2:7 säger att människan, som redan existerade, blev en levande själ.

Så vad var människan från början, innan hon blev ande och själ?

Första Moseboken 1:27 säger att Gud skapade människan till sin egen avbild.

Den första människan skapades inte till deras avbild. Hon var inte tre delar, utan en.

⸻

ENGLISH

When you understand what Ecclesiastes 3:20–21 says, you understand that man was like an animal in that first stage, emotionally speaking.

These were the early ancestors, the early evolutionary humans we talk about. They were humans in the sense that they looked like us and resembled us, but they did not have a spirit or soul in the same way.

How do we know?

SVENSKA

När du förstår vad Predikaren 3:20–21 säger förstår du att människan i känslomässigt hänseende var som ett djur i det första stadiet.

Det handlar om de tidiga förfäderna, de tidiga evolutionära människor som vi talar om. De var människor i den meningen att de såg ut som oss och liknade oss, men de hade inte en ande eller själ på samma sätt.

Hur vet vi det?

⸻

ENGLISH

When you look at Genesis 2:5, it says that man could not yet cultivate the ground.

This is a unique characteristic. No animal can involve itself in complex cultivation.

We know from studying the records, and I talk about this in one of my videos on The Wisdom Room on YouTube, that early man became the kind of man who could cultivate the ground with a spirit and soul.

SVENSKA

När du tittar på Första Moseboken 2:5 står det att människan ännu inte kunde odla marken.

Detta är en unik egenskap. Inget djur kan ägna sig åt avancerad odling.

Vi vet genom att studera de historiska fynden, och jag talar om detta i en av mina videor på The Wisdom Room på YouTube, att den tidiga människan blev den typ av människa som kunde odla marken med en ande och själ.

⸻

ENGLISH

We know this through the records because the oldest cultivated seeds were found around Israel.

The oldest Neolithic people are associated with the period when we began cultivating the ground.

The oldest record of a man connected to us through DNA, from England, also comes from that Neolithic period.

Although these were our early ancestors and they were humans, they did not have the ability to cultivate scientifically until around 12,000 BC.

This shows that something happened. There was a transformation.

SVENSKA

Vi vet detta genom fynden eftersom de äldsta odlade fröna hittades runt Israel.

De äldsta neolitiska människorna förknippas med den period då vi började odla marken.

Det äldsta fyndet av en människa som genom DNA är kopplad till oss, från England, kommer också från den neolitiska perioden.

Även om dessa var våra tidiga förfäder och de var människor, hade de inte förmågan att bedriva odling på ett vetenskapligt sätt förrän omkring 12 000 f.Kr.

Detta visar att något hände. Det skedde en förvandling.

⸻

ENGLISH

This was Genesis 2:7: man was transformed.

Man was formed, not made.

The first man was created. The second Adam was a transformation.

God formed and transformed Adam from man, not from the Earth, as many English translations say.

He formed man. He was a clone of the old man. God cloned Adam from man.

That is what it means: man, Earth. They have the same meaning. Man means Earth.

SVENSKA

Detta var Första Moseboken 2:7: människan blev förvandlad.

Människan formades, hon skapades inte.

Den första människan skapades. Den andra Adam var en förvandling.

Gud formade och förvandlade Adam från människan, inte från jorden, som många engelska översättningar säger.

Han formade människan. Han var en klon av den gamla människan. Gud klonade Adam från människan.

Det är vad det betyder: människa, jord. De har samma betydelse. Människa betyder jord.

⸻

ENGLISH

Adam was simply a clone. It is not about particles from the Earth, as many English translations say.

The smallest particle cannot be divided endlessly. If you divide an atom further, it is no longer the same thing. So you cannot have a particle of a particle of Earth, because that would be like saying an atom of an atom.

Once you begin to understand the Scriptures and how God speaks through confirmation, you begin to understand what He is saying.

But you must confirm the Word by the Word.

SVENSKA

Adam var helt enkelt en klon. Det handlar inte om partiklar från jorden, som många engelska översättningar säger.

Den minsta partikeln kan inte delas i oändlighet. Om du delar en atom ytterligare är det inte längre samma sak. Därför kan du inte ha en partikel av en partikel av jorden, för då skulle det vara som att säga en atom av en atom.

När du börjar förstå Skrifterna och hur Gud talar genom bekräftelse börjar du förstå vad han säger.

Men du måste bekräfta Ordet genom Ordet.

⸻

ENGLISH

You cannot just read the Word.

There are many Scriptures that speak about these things. Paul speaks about how every kind of creature has its own body and its own kind. [1 Corinthians 15:39]

So the atom that God is referring to is not an atom. He is referring to cells.

God made man from cells because they are the smallest living particles.

It is not a physical part of the Earth that became man, but a cell. Cells are the smallest living particles, and Paul explains this and helps us understand that cells have their own form and life.

SVENSKA

Du kan inte bara läsa Ordet.

Det finns många bibelställen som talar om dessa saker. Paulus talar om hur varje slags varelse har sin egen kropp och sitt eget slag. [1 Korinthierbrevet 15:39]

Så den atom som Gud syftar på handlar inte om atomer, utan om celler.

Gud skapade människan av celler eftersom de är de minsta levande partiklarna.

Det är inte en fysisk del av jorden som blev människa, utan en cell. Celler är de minsta levande partiklarna, och Paulus förklarar detta och hjälper oss att förstå att celler har sin egen form och sitt eget liv.

⸻

ENGLISH

But anyway, the main point here is that God created the visible universe from Himself. He had to wound His soul to be able to bring it into existence.

That is what it means: by My wounds you are healed; by My wounds you have life.

So you can go back to that Word and use it in your personal circumstances. It has power.

SVENSKA

Men hur som helst, huvudpoängen här är att Gud skapade det synliga universum från sig själv. Han behövde såra sin själ för att kunna frambringa det.

Det är vad det betyder: genom mina sår är du helad; genom mina sår har du liv.

Så du kan gå tillbaka till det ordet och använda det i dina personliga omständigheter. Det har kraft.

THE NAME OF JESUS IS THE WORD OF GOD

JESU NAMN ÄR GUDS ORD

ENGLISH

Even if you believe, but you do not have power, you cannot be like the seven sons of Sceva.

They also used the Word. They said, “In the name of Jesus whom Paul preaches,” but it did not work for them. [Acts 19:13–16]

You need to have the Word.

When you say, “I believe in the name of Jesus,” the name of Jesus is the Word of God.

SVENSKA

Även om du tror, men inte har någon kraft, kan du inte vara som de sju sönerna till Skeva.

De använde också Jesu namn. De sa: ”I Jesu namn, honom som Paulus predikar”, men det fungerade inte för dem. [Apostlagärningarna 19:13–16]

Du måste ha Ordet.

När du säger: ”Jag tror på Jesu namn”, är Jesu namn Guds ord.

⸻

ENGLISH

Revelation 19:13 says it clearly. His name, referring to the Son of God, is called the Word of God.

He is also called King of Kings. [Revelation 19:13, 16]

So we know this is referring to Christ.

Christ is eternally the Word of God, but the Word became flesh.

SVENSKA

Uppenbarelseboken 19:13 säger det tydligt. Hans namn, med hänvisning till Guds Son, kallas Guds ord.

Han kallas också Kungarnas Kung. [Uppenbarelseboken 19:13, 16]

Så vi vet att detta syftar på Kristus.

Kristus är evigt Guds ord, men Ordet blev kött.

⸻

ENGLISH

It is not a new idea.

All these religions that deny Christ and say that God cannot become a human being are missing something very important.

In Genesis 18, God appeared as three human beings.

The Hebrew word malak means messenger. It does not necessarily mean an angel in the way people commonly understand the word.

Even if you think the other two were angels in Genesis 18, the one who sent them appeared as a human being.

SVENSKA

Det är ingen ny idé.

Alla dessa religioner som förnekar Kristus och säger att Gud inte kan bli en människa missar något mycket viktigt.

I Första Moseboken 18 visade sig Gud som tre människor.

Det hebreiska ordet malak betyder budbärare. Det betyder inte nödvändigtvis en ängel på det sätt som människor vanligtvis förstår ordet.

Även om du anser att de två andra var änglar i Första Moseboken 18, visade sig den som sände dem som en människa.

⸻

ENGLISH

So you are saying that God the Father Himself appeared as a human being.

The Bible says that Abraham worshipped them.

And guess what? When God sent the other two messengers in Genesis 19, Lot also worshipped them and called them Lord. He used the plural, not the singular. He was referring to both of them as lords. [Genesis 18:1–3; Genesis 19:1–2]

SVENSKA

Så du säger alltså att Gud Fadern själv visade sig som en människa.

Bibeln säger att Abraham tillbad dem.

Och vet du vad? När Gud sände de två andra budbärarna i Första Moseboken 19, tillbad Lot också dem och kallade dem Herre. Han använde pluralformen, inte singularformen. Han syftade på dem båda som herrar. [Första Moseboken 18:1–3; Första Moseboken 19:1–2]

⸻

ENGLISH

According to Jewish tradition, until around 83 BC, Adonai was regarded as a name for God. But then people became confused. How could God be three?

The Scripture says in Psalm 110:1: “The LORD said unto my Lord, Sit thou at my right hand.”

David said that the Lord spoke to his Lord and told him to sit at His right hand.

This confused many people. If God is God, how can the Lord say to my Lord?

SVENSKA

Enligt judisk tradition betraktades Adonai som ett namn för Gud fram till omkring 83 f.Kr. Men sedan blev människor förvirrade. Hur kunde Gud vara tre?

Skriften säger i Psaltaren 110:1: ”Herren sade till min Herre: Sätt dig på min högra sida.”

David sa att Herren talade till sin Herre och uppmanade honom att sätta sig på hans högra sida.

Detta förvirrade många människor. Om Gud är Gud, hur kan då Herren säga till min Herre?

⸻

ENGLISH

So they said that Adonai must mean something else. He cannot be another God.

There are so many Scriptures that refer to both the Holy Spirit and the Son of God as Lord. But today people still do not believe that God can be three.

I ask them: Is a dog’s son also a dog?

If a dog has a son, do you call it a different animal? Is it less than an animal?

Why would God’s Son be less than God Himself?

SVENSKA

Därför sa de att Adonai måste betyda något annat. Han kan inte vara en annan Gud.

Det finns så många bibelställen som hänvisar till både den Helige Ande och Guds Son som Herre. Men ändå tror människor i dag inte att Gud kan vara tre.

Jag frågar dem: Är en hunds son också en hund?

Om en hund får en son, kallar du den då för ett annat djur? Är den mindre än ett djur?

Varför skulle Guds Son vara mindre än Gud själv?

⸻

ENGLISH

He is His only begotten Son. Think about that.

He is of the same species as His Father.

God is not His name. God is the name of His species.

It is like me saying, “I am human.” My children call me father. They call me dad. That is what they call me at home.

That is why Jesus came to reveal God as His Father.

SVENSKA

Han är hans enfödde Son. Tänk på det.

Han är av samma art som sin Fader.

Gud är inte hans namn. Gud är namnet på hans art.

Det är som när jag säger: ”Jag är människa.” Mina barn kallar mig far. De kallar mig pappa. Det är vad de kallar mig hemma.

Det är därför Jesus kom för att uppenbara Gud som sin Fader.

⸻

ENGLISH

He is the Father of all spirits. Scripture speaks of the Father, from whom every family gets its name. [Hebrews 12:9; Ephesians 3:14–15]

We have a Father because He is first the Father of His Son.

The Father and the Son are both of the same kind.

SVENSKA

Han är alla andars Fader. Skriften talar om Fadern, från vilken alla familjer får sitt namn. [Hebreerbrevet 12:9; Efesierbrevet 3:14–15]

Vi har en Fader eftersom han först är Fader till sin Son.

Fadern och Sonen är båda av samma slag.

THE HOLY SPIRIT AS MOTHER

DEN HELIGE ANDE SOM MODER

ENGLISH

And according to Scripture, the Holy Spirit is also called the Mother.

In Galatians 4:26, it speaks about the mother of us all. [Galatians 4:26]

In Genesis, Adam named his wife Eve because she was the mother of all living. [Genesis 3:20]

Eve was not simply a mother in the ordinary sense. She represents the mother of all living.

SVENSKA

Och enligt Skriften kallas den Helige Ande också för Modern.

I Galaterbrevet 4:26 talas det om modern till oss alla. [Galaterbrevet 4:26]

I Första Moseboken gav Adam sin hustru namnet Eva eftersom hon var moder till allt levande. [Första Moseboken 3:20]

Eva var inte bara en mor i vanlig bemärkelse. Hon representerar modern till allt levande.

⸻

ENGLISH

The Scripture is very clear about this.

In Isaiah 66:13, it says: “As one whom his mother comforteth, so will I comfort you.” [Isaiah 66:13]

A Comforter.

Who is the Comforter?

Jesus calls the Spirit the Comforter in John 15:26. He says that when the Spirit comes, the Comforter will be sent.

The one who speaks on My behalf shall represent everything. Everything she says will be what I am saying.

SVENSKA

Skriften är mycket tydlig med detta.

I Jesaja 66:13 står det: ”Som en mor tröstar sitt barn, så ska jag trösta er.” [Jesaja 66:13]

En Tröstare.

Vem är Tröstaren?

Jesus kallar Anden för Tröstaren i Johannes 15:26. Han säger att när Anden kommer ska Tröstaren sändas.

Den som talar på mitt vägnar ska representera allt. Allt hon säger kommer att vara det jag säger.

⸻

ENGLISH

So in Scripture we have Father, Son and Mother.

This is why we are made in their image. This is why we have mothers.

Eve was not an afterthought. She was not an afterthought. She was already within Adam.

Look at the Scriptures. John 15:26 speaks of the Spirit of God, which proceeds from the Father, just as Eve proceeds from Adam.

SVENSKA

Så i Skrifterna har vi Fader, Son och Moder.

Det är därför vi är skapade till deras avbild. Det är därför vi har mödrar.

Eva var inte en eftertanke. Hon var inte en eftertanke. Hon fanns redan inom Adam.

Titta på Skrifterna. Johannes 15:26 talar om Guds Ande, som utgår från Fadern, precis som Eva utgick från Adam.

⸻

ENGLISH

When God created man in His image, He created man both male and female. They already existed. [Genesis 1:27]

Adam was formed from man’s cells and particles. The smallest living cell is a particle. It is not an atom, and it is not dirt.

And in the same way that God cloned man from our early human ancestors, He also cloned Eve from Adam.

Eve proceeded out of Adam.

SVENSKA

När Gud skapade människan till sin avbild skapade han människan till man och kvinna. De existerade redan. [Första Moseboken 1:27]

Adam formades av människans celler och partiklar. Den minsta levande cellen är en partikel. Det är inte en atom och det är inte jord.

Och på samma sätt som Gud klonade människan från våra tidiga mänskliga förfäder klonade han också Eva från Adam.

Eva utgick från Adam.

⸻

ENGLISH

What is Eve made of today? It is called cells.

The richest source of cells is bone. Bone is the only part of your body that regenerates, and it is also very rich in cells.

These are the cells that God used.

In fact, there has been research, some in Sweden and some in China, I believe, where female mice were cloned from cells from male mice.

I have this in one of my videos, Formation versus Creation.

SVENSKA

Vad består Eva av i dag? Det kallas celler.

Den rikaste källan till celler är ben. Ben är den enda delen av kroppen som regenereras, och den är också mycket rik på celler.

Det var dessa celler som Gud använde.

Faktum är att det har gjorts forskning, en del i Sverige och en del i Kina, tror jag, där man har klonat honmöss från celler från hanmöss.

Jag har detta i en av mina videor, Formation versus Creation.

⸻

ENGLISH

The creation of man in Genesis 1:27, in His own image, was not the same as the forming described later.

God said: “Let us make man in our image.”

So you understand yourself better when you understand this.

There is another Scripture in Romans 1:20. If you want to understand spiritual things, you can observe natural things. [Romans 1:20]

If God has a Father, why do you think God does not also have a Mother?

SVENSKA

Skapelsen av människan i Första Moseboken 1:27, till Guds avbild, var inte samma sak som formandet som beskrivs senare.

Gud sa: ”Låt oss göra människor till vår avbild.”

Så du förstår dig själv bättre när du förstår detta.

Det finns ett annat bibelställe i Romarbrevet 1:20. Om du vill förstå andliga ting kan du betrakta naturliga ting. [Romarbrevet 1:20]

Om Gud har en Fader, varför tror du då inte att Gud också har en Moder?

⸻

ENGLISH

In fact, I will prove it to you through Matthew 1:20.

It says that Mary was found with child in her womb by the Holy Spirit. [Matthew 1:20]

The Holy Spirit was the surrogate mother. A womb carries a child; the child is not carried in the fallopian tube. The child is carried in the womb.

Mary was the surrogate for the body of Jesus, but His soul and Spirit came from the Holy Spirit.

SVENSKA

Faktum är att jag ska bevisa det för dig genom Matteusevangeliet 1:20.

Där står det att Maria var havande i sitt moderliv genom den Helige Ande. [Matteusevangeliet 1:20]

Den Helige Ande var surrogatmodern. Ett moderliv bär ett barn; barnet bärs inte i äggledaren. Barnet bärs i livmodern.

Maria var surrogat för Jesu kropp, men hans själ och Ande kom från den Helige Ande.

UNDERSTANDING THE THREE PARTS OF MAN

ATT FÖRSTÅ MÄNNISKANS TRE DELAR

ENGLISH

Remember, man became spirit and soul in Genesis 2:7.

So what is a man?

A man is a physical body, which always comes with emotions. According to Scripture, every living thing has its own spirit.

The spirit of the body is your emotions.

A dog has the spirit of the Earth. That is why animals do not have a conscious mind in the same way we do. They have emotions, instincts and desires.

SVENSKA

Kom ihåg att människan blev ande och själ i Första Moseboken 2:7.

Så vad är en människa?

En människa är en fysisk kropp som alltid kommer med känslor. Enligt Skrifterna har alla levande varelser sin egen ande.

Kroppens ande är dina känslor.

En hund har jordens ande. Det är därför djur inte har ett medvetet sinne på samma sätt som vi. De har känslor, instinkter och begär.

⸻

ENGLISH

We also have these things.

Ecclesiastes 3:20–21 shows that we are like animals at that first level, but we have a second level, the conscious mind, and a third level, the spirit, which we use to engage with the spiritual world. [Ecclesiastes 3:20–21]

If you want to know someone in the spirit, those are the people you are going to know in heaven.

If you do not know someone in the spirit, you will not know them in the same way.

SVENSKA

Vi har också dessa saker.

Predikaren 3:20–21 visar att vi liknar djuren på det första stadiet, men vi har ytterligare en nivå, det medvetna sinnet, och en tredje nivå, anden, som vi använder för att kommunicera med den andliga världen. [Predikaren 3:20–21]

Om du vill känna någon i anden är det dessa människor du kommer att känna i himlen.

Om du inte känner någon i anden kommer du inte att känna dem på samma sätt.

⸻

ENGLISH

There are three different kinds of minds.

Your emotions are a mind. I can know you emotionally.

When I marry my wife, we have an emotional relationship.

This is why the Scripture says that a man and a woman shall become one flesh. [Genesis 2:24]

The spirit of the flesh is what is referred to in Ecclesiastes 3:21.

SVENSKA

Det finns tre olika slags sinnen.

Dina känslor är ett sinne. Jag kan känna dig känslomässigt.

När jag gifter mig med min fru har vi en känslomässig relation.

Det är därför Skriften säger att en man och en kvinna ska bli ett kött. [Första Moseboken 2:24]

Köttets ande är det som hänvisas till i Predikaren 3:21.

⸻

ENGLISH

It is not just your physical body.

When you read the Scripture that says the spirit is against the flesh and the flesh against the spirit, it is not your physical body fighting the Holy Spirit. It is the instincts of your body fighting against what the Spirit wants. [Galatians 5:17]

Everybody who is alive in a physical body has emotions. That is what keeps us alive.

SVENSKA

Det handlar inte bara om din fysiska kropp.

När du läser Skriften som säger att anden står emot köttet och köttet står emot anden, handlar det inte om att din fysiska kropp kämpar mot den Helige Ande. Det handlar om kroppens instinkter som kämpar mot det som Anden vill. [Galaterbrevet 5:17]

Alla som lever i en fysisk kropp har känslor. Det är det som håller oss vid liv.

⸻

ENGLISH

That is why people can lose their mental abilities through dementia and different kinds of mental illnesses, but they are still alive.

They can still eat and communicate in some way, even though they no longer have the same consciousness.

They still have emotions.

It is important to understand the three different parts because if you do not educate your spirit and allow it to grow in the Word, you will not recognise things in this world. You will not even recognise people you already know.

SVENSKA

Det är därför människor kan förlora sina mentala förmågor genom demens och olika slags psykiska sjukdomar, men ändå vara vid liv.

De kan fortfarande äta och kommunicera på något sätt, även om de inte längre har samma medvetande.

De har fortfarande känslor.

Det är viktigt att förstå de tre olika delarna eftersom du inte kommer att känna igen saker i denna värld om du inte fostrar din ande och låter den växa i Ordet. Du kommer inte ens att känna igen människor som du redan känner.

⸻

ENGLISH

I have been allowed to see these things, and many questions have come to me.

People were like babies. They had not grown. Their spirits were not mature.

This is why the apostle Paul said that we should desire the sincere milk of the Word so that we might grow. [1 Peter 2:2]

Your spirit needs to grow.

SVENSKA

Jag har fått tillåtelse att se dessa saker, och många frågor har kommit till mig.

Människor var som spädbarn. De hade inte vuxit. Deras andar var inte mogna.

Det är därför aposteln Paulus sa att vi ska längta efter Ordets rena mjölk så att vi kan växa. [1 Petrusbrevet 2:2]

Din ande behöver växa.

⸻

ENGLISH

If you want to know your wife, know her in the spirit.

All the mental knowledge you have, even here on Earth, can be affected.

Have you not seen what dementia does to people? People no longer recognise the person they are speaking to.

It is the same principle in the spirit.

Your memories are stored in your body. If your mind has no access to them, there is no way for you to know the things you knew yesterday.

SVENSKA

Om du vill känna din fru, lär känna henne i anden.

All den mentala kunskap du har, även här på jorden, kan påverkas.

Har du inte sett vad demens gör med människor? Människor känner inte längre igen dem de talar med.

Det är samma princip i anden.

Dina minnen finns lagrade i din kropp. Om ditt sinne inte har tillgång till dem finns det inget sätt för dig att känna till det du visste i går.

⸻

ENGLISH

That is why the mind of the spirit is important.

Whatever you know with the mind of your spirit is eternal. You will know it in heaven because your spirit knows it.

That is why it says: “I know that I am with you.” I know in spirit, through the spirit. It is your spiritual mind.

It is the full spirit, and it knows through confirmation, through the Word.

SVENSKA

Det är därför andens sinne är viktigt.

Det du känner till genom din andes sinne är evigt. Du kommer att känna till det i himlen eftersom din ande känner till det.

Det är därför det står: ”Jag vet att jag är med dig.” Jag vet i anden, genom anden. Det är ditt andliga sinne.

Det är den fullständiga anden, och den känner genom bekräftelse, genom Ordet.

WHAT WE KNOW IN THE SPIRIT IS ETERNAL

DET VI KÄNNER TILL I ANDEN ÄR EVIGT

ENGLISH

When you are in the spirit and meditating on everything you learn and know – whether it is loving your wife, loving your neighbour as yourself, or whatever you do through the Word – these are real things.

The story of the Good Samaritan is an eternal Word because it was done in the spirit. [Luke 10:25–37]

Even in heaven, it is spoken about.

SVENSKA

När du befinner dig i anden och begrundar allt du lär dig och känner till – oavsett om det handlar om att älska din fru, din nästa som dig själv eller vad du än gör genom Ordet – är detta verkliga ting.

Berättelsen om den barmhärtige samariern är ett evigt ord eftersom det utfördes i anden. [Lukasevangeliet 10:25–37]

Även i himlen talas det om det.

⸻

ENGLISH

Everything David did is spoken about because of the Word of God. The things he did through the Word are eternal.

The disciples said that there were many things Jesus did that they did not even write about. If they had written everything down, there would not have been enough space to store all the books. There were so many things. [John 21:25]

But only the things that were spiritual, the things that were eternal, made it into the Gospel.

SVENSKA

Allt som David gjorde omtalas på grund av Guds ord. Det han gjorde genom Ordet är evigt.

Lärjungarna sa att det fanns många saker som Jesus gjorde som de inte ens skrev ner. Om de hade skrivit ner allting skulle det inte ha funnits plats att förvara alla böcker. Det fanns så många saker. [Johannesevangeliet 21:25]

Men endast de saker som var andliga, de saker som var eviga, kom med i evangeliet.

⸻

ENGLISH

Why?

Because they were based on the Word, not on the flesh.

Although we knew Jesus in the flesh, we knew Him emotionally. We do not know Him like that anymore.

Why?

Because His flesh returned to the Earth.

Death is a separation of your emotions, your soul and your spirit.

SVENSKA

Varför?

Därför att de grundades på Ordet, inte på köttet.

Även om vi kände Jesus i köttet kände vi honom känslomässigt. Vi känner honom inte på det sättet längre.

Varför?

Därför att hans kött återvände till jorden.

Döden är en separation mellan dina känslor, din själ och din ande.

⸻

ENGLISH

Your emotions return to the Earth. Your spirit goes to heaven. Your soul waits for the day of salvation to be reunited with your spirit.

So if your spirit is in heaven and you have not grown in the spirit, you will be like a child.

It is the Word that makes your spirit grow.

SVENSKA

Dina känslor återvänder till jorden. Din ande går till himlen. Din själ väntar på frälsningens dag då den ska återförenas med din ande.

Så om din ande är i himlen och du inte har vuxit i anden kommer du att vara som ett barn.

Det är Ordet som får din ande att växa.

⸻

ENGLISH

So do not think that it is a waste of time to invest in the Word.

You can be a good person, but invest in understanding the Word, because that is the real reality in the next life, in the invisible world.

95.4% of the universe is confirmed to be invisible. The invisible is a real entity. It is a real place that we cannot physically access.

SVENSKA

Tro inte att det är bortkastad tid att investera i Ordet.

Du kan vara en god människa, men investera i att förstå Ordet, för det är den verkliga verkligheten i nästa liv, i den osynliga världen.

95,4 procent av universum är bekräftat vara osynligt. Det osynliga är en verklig entitet. Det är en verklig plats som vi inte kan komma åt fysiskt.

⸻

ENGLISH

Jesus spoke about the invisible world. It is the world that exists beyond what we can physically see. [John 17:22]

Everything I am speaking about can be found on the website The Wisdom Room, where you can go and read the teachings.

You can go to the website and look at the messages. You can find another message or ask them to change it this morning so that everything I have just written is included.

SVENSKA

Jesus talade om den osynliga världen. Det är den värld som existerar bortom det vi kan se fysiskt. [Johannesevangeliet 17:22]

Allt detta som jag talar om kan du hitta på webbplatsen The Wisdom Room, där du kan gå in och läsa undervisningen.

Du kan gå till webbplatsen och titta på budskapen. Du kan hitta ett annat budskap eller be dem att ändra det i morse så att allt detta som jag just har skrivit kommer med.

⸻

ENGLISH

There is a lot more to say, but the Word of God is what you use for the invisible world, the eternal world.

That is the invisible world that we will enter through the spirit.

Our souls will remember what is in the flesh or what is in the spirit.

So I am telling you to invest in your spirit, because that is the eternal knowledge that you keep.

Thank you.

SVENSKA

Det finns mycket mer att säga, men Guds ord är det du använder för den osynliga världen, den eviga världen.

Det är den osynliga världen som vi kommer att träda in i genom anden.

Våra själar kommer att minnas det som finns i köttet eller det som finns i anden.

Så jag uppmanar er att investera i er ande, för det är den eviga kunskap som ni behåller.

Tack.
`;
