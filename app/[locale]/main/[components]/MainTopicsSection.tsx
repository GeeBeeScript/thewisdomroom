"use client";
import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { paths } from "@/app/paths";
import { useTranslations } from "next-intl";

function limitWords(text: string, wordamount: number) {
  return text.split(" ").slice(0, wordamount).join(" ");
}

const MainTopicsSection = () => {
  const [mainExpandStatus, setMainExpandStatus] = useState<boolean>(false);
  const [chatNameError, setChatNameError] = useState<boolean>(false);
  const chatRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const t = useTranslations("HomePage")

  const toggleMainExpand = () => {
    setMainExpandStatus((prevState) => !prevState);
  };

  const onSubmitAskChat = () => {
    if (chatRef.current?.value === "") {
      setChatNameError(true);
      return;
    }
    setChatNameError(false);
    router.push(`/main/AskAQuestion?username=${encodeURIComponent(chatRef.current?.value ?? "")}`);
  };

  const onChatNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length == 1) {
      setChatNameError(false);
    }
  };

  return (
    <section className="sm:mt-3 sm:mb-5 px-2">
      <div className="my-2">
        <h1 className="font-bold font-hanken text-[1.2rem] py-2 ml-2">
          {t('majorTopics')}
        </h1>
      </div>
      <div className=" grid grid-cols-1 max-md:gap-4 gap-2 md:grid-cols-2 md:grid-rows-3">
        <div
          className={`${!mainExpandStatus ? "md:row-span-3" : "md:col-span-2 md:row-span-3 mb-5"} md:mr-3 px-5 py-3 bg-white shadow-[2px_2px_3px_1px_rgba(0,0,0,0.49)]`}
        >
          <div className="flex flex-col justify-evenly items-center gap-2 font-manrope text-[#444]">
            <p className="font-bold my-2 py-2 font-chivo text-3xl  border-b border-black/20 text-center">
              What is the Word?
            </p>
            <div
              className={`px-2 relative max-md:hidden ${mainExpandStatus ? "" : "line-clamp-20"}`}
            >
              What is The Word? Jesus said: “Ye do err, not knowing the
              scriptures, nor the power of God.” Notice something. Jesus
              distinguishes between “the scriptures” and “the power of God.”
              Why? Because the power of God is The Word. I can say, “Man’s best
              friend is cool.” I haven’t explained that man’s best friend is a
              dog. But if you know what man’s best friend is, you understand
              what I mean: dogs are cool. The books of the Bible write this way.
              They make statements based upon the end-result meaning, then
              expect you to search the other writings, the other Scriptures, to
              discover what they are talking about. The confirmations reveal
              what The Word is. Remember, “Bible” simply means books. It isn’t
              one book. It is a collection of 66 books, written by approximately
              40 witnesses. That is why the two-witness principle in the books
              of the Bible is so important: “In the mouth of two or three
              witnesses every word may be established.” Moses himself
              established this as a principle of judgment. So why do we assume
              this rule applies to humans, but somehow doesn’t apply to God?
              David gives us the clue: “For ever, O LORD, thy word is settled in
              heaven.” You cannot settle something with yourself. You don’t
              agree alone. The hint is that the Father and the Son agreed. The
              Word was settled in heaven because the Father and the Son
              established it together in the eternal world. Jesus confirmed
              exactly this principle: “I am one that bear witness of myself, and
              the Father that sent me beareth witness of me.” Two witnesses. So
              when I judge a biblical claim to be God’s Word, where is the
              confirmation? There are approximately 259,000 confirmations across
              the 40 books, according to cross-reference analysis. Whether
              someone calculates 5,000, 100,000 or 259,000 is almost irrelevant
              to my point. The point is the vast network of cross-references and
              confirmations. Not random statements. Testimony confirming
              testimony. 40 witnesses. 66 books. Approximately 1,850 years of
              testimony, from Moses to John. That is The Word. This is why I
              don’t accept every statement in the books of the Bible as The Word
              merely because it is written in the Scriptures. Jesus didn’t
              either. Jesus established that many things Moses wrote were not
              eternal laws for all humanity, but were permitted because of “the
              hardness of your hearts.” Moses gave 10 commandments. Christ gave
              the rich young ruler 7. And Christ removed the laws that did not
              apply to humanity universally. Why? Because Moses was not the
              final authority. Jesus is. Eagle-eyed scholars can search the
              books of the Old and New Testament and find that no other writer
              confirms many of the laws Moses gave as eternal laws for all
              humanity. And this is where people forget something important. God
              the Father was Lord and King over Israel. Until Israel asked for a
              human king. They chose Saul. You can read the whole account in
              Samuel. The Father was the King. Then Israel demanded an earthly
              executive. And this gives us another way to understand the law. An
              executive branch can issue commands and administer laws, but those
              decisions remain subject to the higher authority that established
              the government. The Father gave Israel laws for a particular
              dispensation. But the eternal laws for humanity had to be
              established in the eternal world by the Father and the Son. The
              New Testament reveals the laws of that invisible world. That is
              why Jesus said: “I am the Lord of the sabbath.” He governs the
              law. This is what it means to say Jesus is Lord. His law presides
              over every other law: “Thou shalt love thy neighbour as thyself.”
              John confirmed it. Matthew confirmed it. Paul confirmed it. Moses
              confirmed the principle. And Paul said: “For all the law is
              fulfilled in one word, even in this; Thou shalt love thy neighbour
              as thyself.” So the law is not simply about what Moses wrote. It
              is about what has been established by the witnesses. And this is
              exactly why the witness principle matters. I don’t have to accept
              everything Paul says as The Word either. Paul himself said: “I
              speak this, not the Lord.” Three times he makes this distinction.
              So Paul is not above the witness rule. I can correct Paul, but
              only according to The Word. His statements concerning women
              preaching in the church, covering the hair, and other such
              instructions are not confirmed by the other 40 witnesses in the
              same way that the command to love your neighbour is. And Paul
              himself highlighted that he was giving his own judgment, not a
              command from the Lord. So who is “The Lord”? Paul tells us: “Now
              the Lord is that Spirit.” NOW. This dispensation. The Lord is The
              Spirit. And Paul says: “All scripture is given by inspiration of
              God.” But notice the distinction. The written word can contain
              testimony, history, prophecy and instruction without every
              statement recorded being an eternal law for all humanity. Jesus
              always said: “It is written.” He didn’t say, “Isaiah wrote.” Why?
              Because the writing existed before the earthly writer. David
              confirmed this: “For ever, O LORD, thy word is settled in heaven.”
              Written. Established. Settled. In the invisible world. And John
              confirms the same thing. Jesus said: “My judgment is true: for I
              am not alone, but I and the Father that sent me. It is also
              written in your law, that the testimony of two men is true. I am
              one that bear witness of myself, and the Father that sent me
              beareth witness of me.” There it is. Two witnesses. Jesus and His
              Father. And now John 1:1 becomes much clearer: “In the beginning
              was the Word, and the Word was with God, and the Word was God.”
              Before the Word became flesh, the Word already existed. In that
              eternal, invisible world, His form is The Word. It is His nature.
              His structure. His expression. And He and His Father established
              the testimony there, before it ever came into our visible world.
              We live in a universe where approximately 95.4% of what we call
              the universe is invisible to us, what science describes through
              dark matter and dark energy. We don’t even fully understand that
              invisible world. But the books of the Bible have been telling us:
              The Word was established there first. Then the testimony came into
              the visible world. Then it was written. Then witness after witness
              confirmed it. That is why I don’t simply ask: “Is it written?” I
              ask: “Is it established?” Where are the witnesses? Where is the
              confirmation? Where is The Word? Because in God’s court, a claim
              is not established simply because somebody says it. The witness
              rule is law. And once you understand that, you begin to understand
              what The Word actually is. The Word is the power of God. And the
              books are the witnesses.
              {mainExpandStatus ? (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readLess')}
                </div>
              ) : (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readMore')}
                </div>
              )}
            </div>
            <div
              className={`px-2 relative md:hidden ${mainExpandStatus ? "" : "line-clamp-2"}`}
            >
              What is The Word? Jesus said: “Ye do err, not knowing the
              scriptures, nor the power of God.” Notice something. Jesus
              distinguishes between “the scriptures” and “the power of God.”
              Why? Because the power of God is The Word. I can say, “Man’s best
              friend is cool.” I haven’t explained that man’s best friend is a
              dog. But if you know what man’s best friend is, you understand
              what I mean: dogs are cool. The books of the Bible write this way.
              They make statements based upon the end-result meaning, then
              expect you to search the other writings, the other Scriptures, to
              discover what they are talking about. The confirmations reveal
              what The Word is. Remember, “Bible” simply means books. It isn’t
              one book. It is a collection of 66 books, written by approximately
              40 witnesses. That is why the two-witness principle in the books
              of the Bible is so important: “In the mouth of two or three
              witnesses every word may be established.” Moses himself
              established this as a principle of judgment. So why do we assume
              this rule applies to humans, but somehow doesn’t apply to God?
              David gives us the clue: “For ever, O LORD, thy word is settled in
              heaven.” You cannot settle something with yourself. You don’t
              agree alone. The hint is that the Father and the Son agreed. The
              Word was settled in heaven because the Father and the Son
              established it together in the eternal world. Jesus confirmed
              exactly this principle: “I am one that bear witness of myself, and
              the Father that sent me beareth witness of me.” Two witnesses. So
              when I judge a biblical claim to be God’s Word, where is the
              confirmation? There are approximately 259,000 confirmations across
              the 40 books, according to cross-reference analysis. Whether
              someone calculates 5,000, 100,000 or 259,000 is almost irrelevant
              to my point. The point is the vast network of cross-references and
              confirmations. Not random statements. Testimony confirming
              testimony. 40 witnesses. 66 books. Approximately 1,850 years of
              testimony, from Moses to John. That is The Word. This is why I
              don’t accept every statement in the books of the Bible as The Word
              merely because it is written in the Scriptures. Jesus didn’t
              either. Jesus established that many things Moses wrote were not
              eternal laws for all humanity, but were permitted because of “the
              hardness of your hearts.” Moses gave 10 commandments. Christ gave
              the rich young ruler 7. And Christ removed the laws that did not
              apply to humanity universally. Why? Because Moses was not the
              final authority. Jesus is. Eagle-eyed scholars can search the
              books of the Old and New Testament and find that no other writer
              confirms many of the laws Moses gave as eternal laws for all
              humanity. And this is where people forget something important. God
              the Father was Lord and King over Israel. Until Israel asked for a
              human king. They chose Saul. You can read the whole account in
              Samuel. The Father was the King. Then Israel demanded an earthly
              executive. And this gives us another way to understand the law. An
              executive branch can issue commands and administer laws, but those
              decisions remain subject to the higher authority that established
              the government. The Father gave Israel laws for a particular
              dispensation. But the eternal laws for humanity had to be
              established in the eternal world by the Father and the Son. The
              New Testament reveals the laws of that invisible world. That is
              why Jesus said: “I am the Lord of the sabbath.” He governs the
              law. This is what it means to say Jesus is Lord. His law presides
              over every other law: “Thou shalt love thy neighbour as thyself.”
              John confirmed it. Matthew confirmed it. Paul confirmed it. Moses
              confirmed the principle. And Paul said: “For all the law is
              fulfilled in one word, even in this; Thou shalt love thy neighbour
              as thyself.” So the law is not simply about what Moses wrote. It
              is about what has been established by the witnesses. And this is
              exactly why the witness principle matters. I don’t have to accept
              everything Paul says as The Word either. Paul himself said: “I
              speak this, not the Lord.” Three times he makes this distinction.
              So Paul is not above the witness rule. I can correct Paul, but
              only according to The Word. His statements concerning women
              preaching in the church, covering the hair, and other such
              instructions are not confirmed by the other 40 witnesses in the
              same way that the command to love your neighbour is. And Paul
              himself highlighted that he was giving his own judgment, not a
              command from the Lord. So who is “The Lord”? Paul tells us: “Now
              the Lord is that Spirit.” NOW. This dispensation. The Lord is The
              Spirit. And Paul says: “All scripture is given by inspiration of
              God.” But notice the distinction. The written word can contain
              testimony, history, prophecy and instruction without every
              statement recorded being an eternal law for all humanity. Jesus
              always said: “It is written.” He didn’t say, “Isaiah wrote.” Why?
              Because the writing existed before the earthly writer. David
              confirmed this: “For ever, O LORD, thy word is settled in heaven.”
              Written. Established. Settled. In the invisible world. And John
              confirms the same thing. Jesus said: “My judgment is true: for I
              am not alone, but I and the Father that sent me. It is also
              written in your law, that the testimony of two men is true. I am
              one that bear witness of myself, and the Father that sent me
              beareth witness of me.” There it is. Two witnesses. Jesus and His
              Father. And now John 1:1 becomes much clearer: “In the beginning
              was the Word, and the Word was with God, and the Word was God.”
              Before the Word became flesh, the Word already existed. In that
              eternal, invisible world, His form is The Word. It is His nature.
              His structure. His expression. And He and His Father established
              the testimony there, before it ever came into our visible world.
              We live in a universe where approximately 95.4% of what we call
              the universe is invisible to us, what science describes through
              dark matter and dark energy. We don’t even fully understand that
              invisible world. But the books of the Bible have been telling us:
              The Word was established there first. Then the testimony came into
              the visible world. Then it was written. Then witness after witness
              confirmed it. That is why I don’t simply ask: “Is it written?” I
              ask: “Is it established?” Where are the witnesses? Where is the
              confirmation? Where is The Word? Because in God’s court, a claim
              is not established simply because somebody says it. The witness
              rule is law. And once you understand that, you begin to understand
              what The Word actually is. The Word is the power of God. And the
              books are the witnesses.
              {mainExpandStatus ? (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readLess')}
                </div>
              ) : (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readMore')}
                </div>
              )}
            </div>
            <div className="my-3">
              <Button asChild className="px-7">
                <Link href={paths.main.viewTeachings()}>
                  {t('exploreQuestions')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="max-md:hidden bg-gray-200/40 rounded-lg px-5 py-3 flex justify-center items-center font-manrope">
          <Link
            href={paths.main.viewTeaching("cmny4nxu10001i0wf2wd4ninn")}
            className="flex flex-col justify-between items-start gap-2"
          >
            <div>
              <div className="bg-gray-400 font-bold font-chivo px-3 py-1 text-[#333] tracking-wider">
                {t('popular')}
              </div>
            </div>
            <div>
              <h2 className="font-bold text-[#444] text-[1.2rem]">
                Explain God being one and three
              </h2>
              <h3 className="px-2 my-2 text-[#444] text-sm italic border-l border-gray-500 line-clamp-2">
                Government is one. Executive is government. Legislature is
                government. Judiciary is government.
              </h3>
              <div className="relative text-sm text-[#444]">
                <div className="line-clamp-2 md:line-clamp-2">
                  Explain God being one and 3? Government is one. Executive is
                  government. Legislature is government. Judiciary is
                  government. All 3 are united as ONE, yet individually, each
                  arm of government is one. Just like Moses, Jesus, & Peter
                  said, a man and woman become one. Yet no one imagines one
                  person. Or God said at the Tower of Babel, “the people are
                  one,” and no one imagined a big green giant like Odysseus. Now
                  substitute government with God. God — all 3 are united as one.
                  Jesus even said, “Father, make them (His disciples) one, as we
                  are one.” The first person to describe God as a government was
                  Isaiah, 700 years before Christ took in a human soul and
                  manifested as a human. Long before that, God — all 3 — visited
                  Abraham as 3 humans, and Abraham worshipped them and fed them
                  (Genesis 18). Hamlahakim means messenger in Hebrew, not angels
                  as the English Bible changed it. Let’s look at Isaiah 9:6. The
                  Government of Heaven shall rest (an ambassador — nations rest
                  on an ambassador) on Jesus’s shoulder. Earlier Isaiah said,
                  “The Son given before a child was born” — He existed already
                  as Son. And His name (as an ambassador of all 3) will
                  therefore be called (ambassadors are Mr. or Mrs., the nation
                  they represent): THE FATHER — Executive (like the Saudi King,
                  or President or Prime Minister of a nation — also called
                  government in that nation). THE CROWN PRINCE — Legislator
                  (like the Saudi Prince Mohammed bin Salman who rules on behalf
                  of his father, or a legislative house, or Joseph ruled on
                  behalf of Pharaoh in Egypt — also called government). The Holy
                  Spirit’s Counselor confirmed in John 14:26 — Judiciary (like
                  the Saudi, Iran, or America Supreme Court — the 3rd arm of
                  government), also called government. These 3 arms of
                  government rule the 95.4% invisible universe — heaven. They
                  are invisible beings. This above revelation is the only
                  biblically confirmed way of representing all 3, because it’s
                  confirmed in Heaven. The Son, a spirit, took on a human soul
                  and human emotion in a human body to dwell among us. Even
                  humans are 3. First our emotions and body were CREATED in Gen
                  1:27 after the father’s emotions only. Then in Gen 2:7, the
                  Holy Spirit transformed — man WAS FORMED into becoming a
                  “spirit & mind,” aka living being & soul. Living always means
                  spirit. Soul always means mind. Ecclesiastes 3:20–21 confirms
                  this also, that man, like animals, came from the “spirit of
                  the earth” — the emotions come from the earth. But the spirit
                  and soul (Ecc. 12:3) come from the sprout.
                </div>
                <div className="hover:text-gray-700 hover:bg-gray-400 transition-all duration-75 ease-in font-bold absolute right-0 bottom-0 bg-gray-200/60 px-3">
                  {`${t('readMore')}...`}
                </div>
              </div>
            </div>
          </Link>
        </div>
        <div className="bg-gray-200/40 rounded-lg px-3 py-3 flex justify-center items-center font-manrope">
          <Link
            href={paths.main.viewTeaching("cmoo53hz8000404l18ohk3778")}
            className="flex flex-col justify-between items-start gap-2"
          >
            <div>
              <div className="bg-gray-400 font-bold font-chivo px-3 py-1 text-[#333] tracking-wider">
                {t('popular')}
              </div>
            </div>
            <div>
              <h2 className="font-bold text-[#444] text-[1.2rem]">
                Did Mary’s motherhood continue beyond the cross?
              </h2>
              <h3 className="px-2 my-2 text-[#444] text-sm italic border-l border-gray-500">
                What did Jesus Himself say about Mary’s motherhood?
              </h3>
              <div className="relative text-sm text-[#444]">
                <div className="line-clamp-1 md:line-clamp-2">
                  I want to share two very important instances where Jesus
                  addressed this very issue. First, consider the moment when
                  Mary and His brothers came looking for Jesus. Someone told
                  Him, “Your mother and brothers are outside.” Jesus replied:
                  “Whoever does the will of My Father in HEAVEN is My brother
                  and sister and mother.” (Matthew 12:47–50) Notice what Jesus
                  does here. He does not deny Mary as His earthly mother. But He
                  does shift the focus away from earthly family ties and toward
                  the spiritual, everlasting relationship with God, by focusing
                  on heaven’s criteria for becoming His family. That distinction
                  is crucial. Mary was His mother according to the flesh, but
                  Jesus was not defining His eternal identity through His
                  earthly motherhood. We also see this distinction when Jesus
                  was twelve years old. When Mary and Joseph found Him in the
                  temple, He said: “Did you not know that I must be about My
                  Father’s business?” (Luke 2:49) Even as a child, Jesus was
                  pointing beyond His earthly family, beyond His parents, to His
                  heavenly Father. His identity and mission were not defined by
                  Mary or Joseph, but by the Father who sent Him. Some recognize
                  Mary as the mother of Christ, as Catholics do. But what
                  exactly does that mean? Scripture makes a distinction between
                  Mary’s earthly motherhood and Christ’s eternal identity. Mary
                  carried Jesus in her womb and gave birth to His physical body.
                  In that limited sense, her role was similar to that of a
                  surrogate mother who only carries babies in her womb: the
                  child’s identity and origin were not derived from her. In
                  fact, Matthew testifies that Christ is “the child of the Holy
                  Ghost,” not Mary’s. Ultimately, Christ is eternal. Mary gave
                  birth to His physical body as a surrogate mother, but not to
                  His eternal identity as the Son of God. Creation and formation
                  Creation and formation are not necessarily the same thing. In
                  Genesis 1:26, God says: “Let us make man in our image, after
                  our likeness.” Yet in Genesis 1:27, we see that God started
                  with an earthly type of creation: “He made man in His own
                  image.” Man had a body with its spirit, just as Ecclesiastes
                  3:20–21 explains that all bodies, human or animal, come with
                  one earthly “spirit of the flesh,” a.k.a. emotions and
                  instincts. The man of Genesis 1:26 had no conscious mind or
                  spirit with which to engage God until his formation in Genesis
                  2:7, after he received spirit and mind. “And the LORD God
                  FORMED the man from the particles of man (I explain this
                  translation in my writings, ‘Creation vs Formation’: cells
                  were taken from man, not earth), before God’s breath, aka
                  Ruach, the Holy Spirit, entered man and then man became a
                  living (spirit) soul (mind).” This “became” is the completion
                  of man’s formation/transformation. The created man of Gen.
                  1:27 was formed (transformed) into a spiritual and conscious
                  man in Gen. 2:7. This is why only humans possess the framework
                  to consciously alter (change/repent) their character or to
                  seek out a belief in a higher power. Many assume biblical
                  formation and creation are the same, but both Moses’ and
                  Jeremiah’s testimonies contradict this. Jeremiah said: “Before
                  I formed you in the womb I knew you.” God speaks of the 3
                  separate beings that make us, formed in Their image (Gen.
                  1:26): Man the emotion, man the conscious mind, and man the
                  spirit. The spirit and soul’s earthly formation began in the
                  womb, when they were set up, formed, and established in the
                  egg. The egg carries the emotional man (the flesh). How do we
                  know only 2 beings meet the 3rd in the body in the womb? Moses
                  testified in Gen. 2:7 that man, a created being from Gen.
                  1:27, became a spirit and soul. Living (spirit), being
                  (soul/mind/consciousness). Scripture also says that children
                  are formed in the womb. Formation speaks not only of the
                  emotions, but of the soul and spirit coming together. Earthly
                  and spiritual motherhood When Scripture speaks of “mother,” it
                  is not always referring to a biological parent. Galatians 4
                  contrasts two Jerusalems: Jerusalem on earth, in bondage with
                  her children, and Jerusalem above, who is free and called “the
                  mother of us all.” This is spiritual language. Our spirits
                  have a source: the Heavenly Mother! Isaiah says, “As a mother
                  comforts, so will I comfort you, in Jerusalem.” Later, Jesus
                  speaks of the Comforter, confirming this invisible-world
                  dimension. The Holy Spirit is often described in nurturing
                  terms. The spirit of wisdom is addressed as “she.” Even the
                  Hebrew word Ruach (Spirit) is grammatically feminine. Adam
                  even named his wife LIFE BECAUSE SHE “ruach” WAS THE BREADTH
                  OF Life. The cross and the transition On the cross, we see
                  another separation. Jesus said to John, “Behold your mother,”
                  and to Mary, “Behold your son.” In doing this, He was
                  entrusting her care to John. But symbolically, it also marked
                  the closing of that earthly mother-son relationship. Even at
                  His physical death, He was emphasizing a transition. The
                  motherhood is over! Death ends all relationships, so why are
                  some Christians still making this relevant? Scripture says,
                  “Though we once knew Christ in the flesh, we know Him so no
                  longer.” The flesh cannot inherit the kingdom of God. Our
                  earthly emotions and desires do not enter heaven, not being
                  able to engage the spirit world. Jesus addressed this: the
                  time is coming when you won’t worship in Jerusalem, but in the
                  spirit (invisible world) and in truth (confirmation of the
                  word). Ecclesiastes 3:21 speaks of “the spirit of earth” in
                  man and beast, returning to the earth where it came from. Our
                  emotions are from the earth. Ecclesiastes 12:7 speaks of
                  another spirit: the spirit in us returns to God who gave it.
                  On the cross, Jesus said, “Father, into Your hands I commit My
                  spirit.” His spirit went upward. This helps us understand the
                  distinction between the earthly and the spiritual spirits. The
                  earth, also called “creation,” produces physical life with an
                  earthly spirit. In Genesis, God spoke to the earth, and the
                  earth brought forth physical things. God don’t create anything
                  physical, but as Galatians 4 clarifies, the earth, like Hagar
                  in the flesh, produced earth things on God the Father
                  Abraham’s command. It even compares Sarah to the Holy Spirit,
                  who desired more spiritual children, after losing the first
                  Adam. Conclusion So when we speak of motherhood, we must
                  distinguish between earthly continuity and spiritual origin.
                  Mary was the surrogate/womb mother of Jesus’ physical body.
                  But Christ, the Anointed One, is eternal. Anointed means The
                  Holy Spirit upon His God the Son spirit. United. His soul, the
                  son of man, was only born 2,000 years ago, but his flesh, of
                  which Mary was connected to by love, not birth, as a
                  surrogate, has since returned to the earth. If we worship
                  Christ, we do not worship His former earthly body. That body
                  was transformed. Scripture says we too shall be changed to be
                  like Him. Therefore, we do not know Him merely according to
                  the body of the emotion. How do we confirm everything above is
                  true? Eight scriptures confirm that, “In the mouth of two or
                  more witnesses, every word of God is established.” The many
                  biblical writers saying the same thing confirms that God’s
                  Word is established.
                </div>
                <div className="font-bold absolute right-0 bottom-0 bg-gray-200/60 px-3 hover:text-gray-700 hover:bg-gray-400 transition-all duration-75 ease-in">
                  {t('readMore')}
                </div>
              </div>
            </div>
          </Link>
        </div>
        <div className="max-md:hidden bg-gray-100/90 rounded-lg px-3 sm:px-7 py-3 flex flex-col gap-2 justify-center items-start font-manrope w-full">
          <p className="font-bold text-[1.2rem] text-[#555]">
            {t('curious')}
          </p>
          <div className="w-full">
            <form className="w-full py-2 border-b border-gray-400">
              <input
                type="text"
                placeholder={t('yourName')}
                ref={chatRef}
                onChange={onChatNameChange}
                className="w-[70%] outline-0 border-0 ring-0 py-3 px-2"
              />
              <Button
                onClick={onSubmitAskChat}
                type="button"
                className="w-[30%] cursor-pointer from-primary via-primary/60 to-primary border-0 bg-transparent bg-linear-to-r bg-size-[200%_auto] hover:bg-transparent hover:bg-position-[99%_center]"
              >
                {t('askAway')}
              </Button>
            </form>
            {chatNameError && (
              <div className="py-1 mt-2 mb-3 underline underline-offset-4 text-red-400 text-sm font-bold italic font-fira">
                {t('addAName')}
              </div>
            )}
            <div className="py-1 my-2 underline underline-offset-4 text-[#555]">
              {t('directedToChat')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainTopicsSection;
