import { useState, useEffect, useCallback } from "react";

// ─── CHAPTER METADATA ──────────────────────────────────────────────────────
const CHAPTERS = [
  { num: 1, name: "Arjuna Vishada Yoga", subtitle: "The Yoga of Arjuna's Despair", totalVerses: 47, description: "Arjuna sees his relatives on the battlefield and is overwhelmed with grief and moral confusion." },
  { num: 2, name: "Sankhya Yoga", subtitle: "The Yoga of Knowledge", totalVerses: 72, description: "Krishna begins his teaching — the nature of the soul, the importance of duty, and detachment from results." },
  { num: 3, name: "Karma Yoga", subtitle: "The Yoga of Action", totalVerses: 43, description: "The path of selfless action — why work is essential and how to act without attachment." },
  { num: 4, name: "Jnana Karma Sanyasa Yoga", subtitle: "The Yoga of Knowledge & Renunciation", totalVerses: 42, description: "The eternal nature of divine knowledge and how wisdom purifies all actions." },
  { num: 5, name: "Karma Sanyasa Yoga", subtitle: "The Yoga of Renunciation", totalVerses: 29, description: "How action and renunciation both lead to liberation, and the state of inner freedom." },
  { num: 6, name: "Dhyana Yoga", subtitle: "The Yoga of Meditation", totalVerses: 47, description: "The practice of meditation, mastering the restless mind, and the balanced life." },
  { num: 7, name: "Jnana Vijnana Yoga", subtitle: "The Yoga of Knowledge & Wisdom", totalVerses: 30, description: "The nature of the Divine — both manifest and unmanifest — and the four types of seekers." },
  { num: 8, name: "Aksara Brahma Yoga", subtitle: "The Yoga of the Imperishable", totalVerses: 28, description: "What happens at the time of death, the cycle of creation, and the eternal reality." },
  { num: 9, name: "Raja Vidya Yoga", subtitle: "The Yoga of Royal Knowledge", totalVerses: 34, description: "The most confidential knowledge — how the Divine pervades everything yet remains transcendent." },
  { num: 10, name: "Vibhuti Yoga", subtitle: "The Yoga of Divine Manifestations", totalVerses: 42, description: "Krishna reveals his divine glories — the extraordinary within the ordinary." },
  { num: 11, name: "Vishwarupa Darshana Yoga", subtitle: "The Yoga of the Universal Form", totalVerses: 55, description: "Arjuna is shown the awe-inspiring cosmic form of the Divine — the vision of totality." },
  { num: 12, name: "Bhakti Yoga", subtitle: "The Yoga of Devotion", totalVerses: 20, description: "The path of love and devotion — the qualities of the ideal devotee." },
  { num: 13, name: "Kshetra Kshetrajna Yoga", subtitle: "The Yoga of the Field & Knower", totalVerses: 35, description: "The body as the field, the soul as its knower — understanding matter and spirit." },
  { num: 14, name: "Gunatraya Vibhaga Yoga", subtitle: "The Yoga of the Three Gunas", totalVerses: 27, description: "The three qualities of nature — sattva, rajas, and tamas — and how they shape behavior." },
  { num: 15, name: "Purushottama Yoga", subtitle: "The Yoga of the Supreme Person", totalVerses: 20, description: "The cosmic tree of existence and the nature of the Supreme Being." },
  { num: 16, name: "Daivasura Sampad Yoga", subtitle: "Divine & Demonic Qualities", totalVerses: 24, description: "The qualities that lead to liberation versus those that lead to bondage." },
  { num: 17, name: "Shraddhatraya Yoga", subtitle: "The Yoga of Three Kinds of Faith", totalVerses: 28, description: "How faith shapes food, worship, charity, and discipline." },
  { num: 18, name: "Moksha Sanyasa Yoga", subtitle: "The Yoga of Liberation", totalVerses: 78, description: "The grand conclusion — duty, surrender, and the final message of the Gita." },
];

// ─── VERSE DATABASE ─────────────────────────────────────────────────────────
const VERSE_DB = {
  "1.1": { sanskrit: "धृतराष्ट्र उवाच\nधर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय॥", transliteration: "Dhṛtarāṣṭra uvāca\nDharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ\nMāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya", meaning: "Dhritarashtra said: O Sanjaya, what did my sons and the sons of Pandu do when they assembled on the holy field of Kurukshetra, eager for battle?", lifeApplication: "Every great transformation begins with a question. The moments you feel most conflicted — about a career change, a relationship, a moral dilemma — are exactly where the greatest learning awaits. Don't avoid the question. Ask it.", theme: "The Beginning" },
  "1.2": { sanskrit: "सञ्जय उवाच\nदृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा।\nआचार्यमुपसङ्गम्य राजा वचनमब्रवीत्॥", transliteration: "Sañjaya uvāca\nDṛṣṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanas tadā\nĀcāryam upasaṅgamya rājā vacanam abravīt", meaning: "Sanjaya said: Seeing the Pandava army in formation, King Duryodhana approached his teacher Drona and spoke.", lifeApplication: "When overwhelmed, Duryodhana's first instinct is to seek his teacher. When you're facing something daunting, go to someone who has walked the path before you. The ego says 'I'll figure it out alone.' Wisdom says 'Let me learn from those who know.'", theme: "Seeking Guidance" },
  "1.3": { sanskrit: "पश्यैतां पाण्डुपुत्राणामाचार्य महतीं चमूम्।\nव्यूढां द्रुपदपुत्रेण तव शिष्येण धीमता॥", transliteration: "Paśyaitāṁ pāṇḍu-putrāṇām ācārya mahatīṁ camūm\nVyūḍhāṁ drupada-putreṇa tava śiṣyeṇa dhīmatā", meaning: "Behold, O Teacher, this mighty army of the sons of Pandu, arrayed by your own talented disciple, the son of Drupada.", lifeApplication: "The skills you teach may be used in ways you don't expect. Your student may surpass you. Don't let this breed insecurity — knowledge multiplies when shared, even in unexpected directions.", theme: "Irony of Knowledge" },
  "1.4": { sanskrit: "अत्र शूरा महेष्वासा भीमार्जुनसमा युधि।\nयुयुधानो विराटश्च द्रुपदश्च महारथः॥", transliteration: "Atra śūrā maheṣvāsā bhīmārjuna-samā yudhi\nYuyudhāno virāṭaś ca drupadaś ca mahārathaḥ", meaning: "Here are heroes, mighty archers equal to Bhima and Arjuna in battle — Yuyudhana, Virata, and the great warrior Drupada.", lifeApplication: "Duryodhana lists his opponents' strengths with anxious precision. We often do the same — cataloging everyone else's talents while forgetting our own. Next time you're sizing up the competition, redirect that energy into sharpening your own abilities.", theme: "Comparison Trap" },
  "1.5": { sanskrit: "धृष्टकेतुश्चेकितानः काशिराजश्च वीर्यवान्।\nपुरुजित्कुन्तिभोजश्च शैब्यश्च नरपुङ्गवः॥", transliteration: "Dhṛṣṭaketuś cekitānaḥ kāśirājaś ca vīryavān\nPurujit kuntibhojaś ca śaibyaś ca narapuṅgavaḥ", meaning: "Dhrishtaketu, Chekitana, the valiant king of Kashi, Purujit, Kuntibhoja, and Shaibya — all great among men.", lifeApplication: "Duryodhana continues listing warriors. Notice how fear makes us obsessively catalog threats. The anxious mind doesn't stop at one worry — it builds a list. Recognizing this pattern is the first step to breaking it.", theme: "The Anxious Mind" },
  "1.6": { sanskrit: "युधामन्युश्च विक्रान्त उत्तमौजाश्च वीर्यवान्।\nसौभद्रो द्रौपदेयाश्च सर्व एव महारथाः॥", transliteration: "Yudhāmanyuś ca vikrānta uttamaujāś ca vīryavān\nSaubhadro draupadeyāś ca sarva eva mahārathāḥ", meaning: "The brave Yudhamanyu, the valiant Uttamauja, the son of Subhadra, and the sons of Draupadi — all great warriors.", lifeApplication: "Every team has depth beyond the obvious stars. In any organization, it's not just the leaders who matter — it's the unsung contributors who make victory possible. Recognize and value every person on your team.", theme: "Team Depth" },
  "1.7": { sanskrit: "अस्माकं तु विशिष्टा ये तान्निबोध द्विजोत्तम।\nनायका मम सैन्यस्य संज्ञार्थं तान्ब्रवीमि ते॥", transliteration: "Asmākaṁ tu viśiṣṭā ye tān nibodha dvijottama\nNāyakā mama sainyasya saṁjñārthaṁ tān bravīmi te", meaning: "But know also the distinguished leaders of our side, O best of Brahmins. I name them for your information.", lifeApplication: "After cataloging the enemy's strength, Duryodhana now rallies his own side. In moments of doubt, it helps to take stock of your own resources — your skills, your network, your experience. You have more going for you than anxiety lets you see.", theme: "Know Your Strengths" },
  "1.8": { sanskrit: "भवान्भीष्मश्च कर्णश्च कृपश्च समितिंजयः।\nअश्वत्थामा विकर्णश्च सौमदत्तिस्तथैव च॥", transliteration: "Bhavān bhīṣmaś ca karṇaś ca kṛpaś ca samitiṁjayaḥ\nAśvatthāmā vikarṇaś ca saumadattis tathaiva ca", meaning: "Yourself, Bhishma, Karna, Kripa who is always victorious, Ashvatthama, Vikarna, and the son of Somadatta.", lifeApplication: "Duryodhana names legends on his side — yet still feels insecure. Having impressive people around you means nothing if you lack inner conviction. Resources don't replace resolve. Confidence must come from within, not from your roster.", theme: "Inner Conviction" },
  "1.9": { sanskrit: "अन्ये च बहवः शूरा मदर्थे त्यक्तजीविताः।\nनानाशस्त्रप्रहरणाः सर्वे युद्धविशारदाः॥", transliteration: "Anye ca bahavaḥ śūrā mad-arthe tyakta-jīvitāḥ\nNānā-śastra-praharaṇāḥ sarve yuddha-viśāradāḥ", meaning: "And many other heroes who are ready to lay down their lives for me, armed with various weapons, all skilled in warfare.", lifeApplication: "People willing to sacrifice for your cause — that's loyalty. But Duryodhana sees it transactionally: they fight 'for me.' True leadership inspires people to fight for a shared purpose, not personal allegiance. Build missions, not dependencies.", theme: "Leadership vs. Ego" },
  "1.10": { sanskrit: "अपर्याप्तं तदस्माकं बलं भीष्माभिरक्षितम्।\nपर्याप्तं त्विदमेतेषां बलं भीमाभिरक्षितम्॥", transliteration: "Aparyāptaṁ tad asmākaṁ balaṁ bhīṣmābhirakṣitam\nParyāptaṁ tv idam eteṣāṁ balaṁ bhīmābhirakṣitam", meaning: "Our army, protected by Bhishma, is unlimited, while their army, protected by Bhima, is limited.", lifeApplication: "Duryodhana tries to convince himself he has the advantage — classic overcompensation for deep insecurity. When you catch yourself rationalizing why you'll definitely win, pause. Real confidence doesn't need constant reassurance. It just prepares and acts.", theme: "False Confidence" },
  "1.11": { sanskrit: "अयनेषु च सर्वेषु यथाभागमवस्थिताः।\nभीष्ममेवाभिरक्षन्तु भवन्तः सर्व एव हि॥", transliteration: "Ayaneṣu ca sarveṣu yathā-bhāgam avasthitāḥ\nBhīṣmam evābhirakṣantu bhavantaḥ sarva eva hi", meaning: "Therefore, stationed in your respective positions at every entrance to the formation, all of you must protect Bhishma.", lifeApplication: "Duryodhana's strategy: protect the strongest person at all costs. In business and life, over-dependence on one person — one leader, one client, one skill — is a fragile strategy. Build systems that don't collapse when one pillar shakes.", theme: "Avoiding Single Points of Failure" },
  "1.12": { sanskrit: "तस्य सञ्जनयन्हर्षं कुरुवृद्धः पितामहः।\nसिंहनादं विनद्योच्चैः शङ्खं दध्मौ प्रतापवान्॥", transliteration: "Tasya sañjanayan harṣaṁ kuru-vṛddhaḥ pitāmahaḥ\nSiṁha-nādaṁ vinadyoccaiḥ śaṅkhaṁ dadhmau pratāpavān", meaning: "Then Bhishma, the grand old man of the Kuru dynasty, roared like a lion and blew his conch, filling Duryodhana's heart with joy.", lifeApplication: "A single gesture of support from a respected elder can transform someone's courage. If you're in a position of seniority, remember that your encouragement carries enormous weight. A word from you might be the thing that keeps someone going.", theme: "The Power of Encouragement" },
  "1.13": { sanskrit: "ततः शङ्खाश्च भेर्यश्च पणवानकगोमुखाः।\nसहसैवाभ्यहन्यन्त स शब्दस्तुमुलोऽभवत्॥", transliteration: "Tataḥ śaṅkhāś ca bheryaś ca paṇavānaka-gomukhāḥ\nSahasaivābhyahanyanta sa śabdas tumulo 'bhavat", meaning: "Then conches, drums, cymbals, and horns suddenly blared forth, and the combined sound was tumultuous.", lifeApplication: "Before any great endeavor, there's a moment of cacophony — everything happening at once, noise everywhere, adrenaline surging. Don't mistake this chaos for a sign that things are going wrong. It's the natural sound of something big about to begin.", theme: "Embrace the Chaos" },
  "1.14": { sanskrit: "ततः श्वेतैर्हयैर्युक्ते महति स्यन्दने स्थितौ।\nमाधवः पाण्डवश्चैव दिव्यौ शङ्खौ प्रदध्मतुः॥", transliteration: "Tataḥ śvetair hayair yukte mahati syandane sthitau\nMādhavaḥ pāṇḍavaś caiva divyau śaṅkhau pradadhmatuḥ", meaning: "Then, seated in their great chariot yoked with white horses, Krishna and Arjuna blew their divine conches.", lifeApplication: "Krishna and Arjuna respond — not with panic, but with their own signal of readiness. When chaos surrounds you, don't just react to the noise. Make your own declaration of intent. Show up with your own confidence.", theme: "Declaring Readiness" },
  "1.15": { sanskrit: "पाञ्चजन्यं हृषीकेशो देवदत्तं धनञ्जयः।\nपौण्ड्रं दध्मौ महाशङ्खं भीमकर्मा वृकोदरः॥", transliteration: "Pāñcajanyaṁ hṛṣīkeśo devadattaṁ dhanañjayaḥ\nPauṇḍraṁ dadhmau mahā-śaṅkhaṁ bhīma-karmā vṛkodaraḥ", meaning: "Krishna blew Panchajanya, Arjuna blew Devadatta, and Bhima of terrible deeds blew his great conch Paundra.", lifeApplication: "Each warrior has their own unique instrument — their own voice, their own way of showing up. You don't need to blow someone else's conch. Find your unique instrument — your particular way of contributing — and sound it boldly.", theme: "Find Your Voice" },
  "1.16": { sanskrit: "अनन्तविजयं राजा कुन्तीपुत्रो युधिष्ठिरः।\nनकुलः सहदेवश्च सुघोषमणिपुष्पकौ॥", transliteration: "Anantavijayaṁ rājā kuntī-putro yudhiṣṭhiraḥ\nNakulaḥ sahadevaś ca sughoṣa-maṇipuṣpakau", meaning: "King Yudhishthira blew Anantavijaya, while Nakula and Sahadeva blew Sughosha and Manipushpaka.", lifeApplication: "Even the quieter members of the team — Nakula and Sahadeva aren't the most famous Pandavas — have their moment to contribute. In any team, make space for every voice. The loudest person isn't always the most important one.", theme: "Every Voice Matters" },
  "1.17": { sanskrit: "काश्यश्च परमेष्वासः शिखण्डी च महारथः।\nधृष्टद्युम्नो विराटश्च सात्यकिश्चापराजितः॥", transliteration: "Kāśyaś ca parameṣvāsaḥ śikhaṇḍī ca mahārathaḥ\nDhṛṣṭadyumno virāṭaś ca sātyakiś cāparājitaḥ", meaning: "The king of Kashi, the great archer Shikhandi, Dhrishtadyumna, Virata, and the unconquered Satyaki.", lifeApplication: "A coalition of diverse warriors, each with different strengths and backgrounds, united by shared purpose. The strongest teams aren't homogeneous — they're diverse groups aligned on a common goal.", theme: "Strength in Diversity" },
  "1.18": { sanskrit: "द्रुपदो द्रौपदेयाश्च सर्वशः पृथिवीपते।\nसौभद्रश्च महाबाहुः शङ्खान्दध्मुः पृथक्पृथक्॥", transliteration: "Drupado draupadeyāś ca sarvaśaḥ pṛthivīpate\nSaubhadraś ca mahā-bāhuḥ śaṅkhān dadhmuḥ pṛthak pṛthak", meaning: "Drupada, the sons of Draupadi, and the mighty-armed son of Subhadra — all blew their conches individually.", lifeApplication: "Notice: 'individually.' Each person sounded their own conch, their own declaration. Unity doesn't mean uniformity. The best collaboration happens when each person brings their authentic self while serving a shared mission.", theme: "Unity in Individuality" },
  "1.19": { sanskrit: "स घोषो धार्तराष्ट्राणां हृदयानि व्यदारयत्।\nनभश्च पृथिवीं चैव तुमुलो व्यनुनादयन्॥", transliteration: "Sa ghoṣo dhārtarāṣṭrāṇāṁ hṛdayāni vyadārayat\nNabhaś ca pṛthivīṁ caiva tumulo vyanunādayan", meaning: "That tumultuous sound, echoing through sky and earth, shattered the hearts of Dhritarashtra's sons.", lifeApplication: "Confidence is contagious — and so is its opposite. When a unified team shows up with full conviction, the opposition feels it before any confrontation begins. Your preparation, your energy, your alignment — these are weapons in themselves.", theme: "The Power of Presence" },
  "1.20": { sanskrit: "अथ व्यवस्थितान्दृष्ट्वा धार्तराष्ट्रान्कपिध्वजः।\nप्रवृत्ते शस्त्रसम्पाते धनुरुद्यम्य पाण्डवः॥", transliteration: "Atha vyavasthitān dṛṣṭvā dhārtarāṣṭrān kapi-dhvajaḥ\nPravṛtte śastra-sampāte dhanur udyamya pāṇḍavaḥ", meaning: "Then, seeing Dhritarashtra's sons standing ready, weapons about to fly, Arjuna raised his bow.", lifeApplication: "The moment before action — bow raised, ready to release. There's a version of this in every important moment of your life: the cursor over 'send,' the deep breath before speaking up, the first line of code on a blank file. Raise your bow.", theme: "The Moment Before" },
  "1.21": { sanskrit: "हृषीकेशं तदा वाक्यमिदमाह महीपते।\nसेनयोरुभयोर्मध्ये रथं स्थापय मेऽच्युत॥", transliteration: "Hṛṣīkeśaṁ tadā vākyam idam āha mahīpate\nSenayor ubhayor madhye rathaṁ sthāpaya me 'cyuta", meaning: "Arjuna said to Krishna: O Infallible One, place my chariot between the two armies.", lifeApplication: "Before acting, Arjuna wants to see clearly. He asks to be positioned where he can observe both sides. Before making any major decision — a job change, an investment, a confrontation — place yourself in the middle first. See all sides. Clarity before action.", theme: "Seek Clarity First" },
  "1.22": { sanskrit: "यावदेतान्निरीक्षेऽहं योद्धुकामानवस्थितान्।\nकैर्मया सह योद्धव्यमस्मिन्रणसमुद्यमे॥", transliteration: "Yāvad etān nirīkṣe 'haṁ yoddhu-kāmān avasthitān\nKair mayā saha yoddhavyam asmin raṇa-samudyame", meaning: "Let me see those who have come here to fight, wishing to please the evil-minded son of Dhritarashtra.", lifeApplication: "Arjuna wants to know exactly who he's up against. In any conflict — professional or personal — taking time to truly understand the other side isn't weakness. It's strategic wisdom. Know what you're walking into before you walk into it.", theme: "Know the Landscape" },
  "1.23": { sanskrit: "योत्स्यमानानवेक्षेऽहं य एतेऽत्र समागताः।\nधार्तराष्ट्रस्य दुर्बुद्धेर्युद्धे प्रियचिकीर्षवः॥", transliteration: "Yotsyamānān avekṣe 'haṁ ya ete 'tra samāgatāḥ\nDhārtarāṣṭrasya durbuddher yuddhe priya-cikīrṣavaḥ", meaning: "I wish to observe those who are assembled here to fight, wanting to please Duryodhana in battle.", lifeApplication: "Understanding motivation is as important as understanding capability. Why are people opposing you? Are they truly against you, or are they serving someone else's agenda? Often, your 'opponents' are just people caught in circumstances, not your real enemies.", theme: "Understanding Motivation" },
  "1.24": { sanskrit: "सञ्जय उवाच\nएवमुक्तो हृषीकेशो गुडाकेशेन भारत।\nसेनयोरुभयोर्मध्ये स्थापयित्वा रथोत्तमम्॥", transliteration: "Sañjaya uvāca\nEvam ukto hṛṣīkeśo guḍākeśena bhārata\nSenayor ubhayor madhye sthāpayitvā rathottamam", meaning: "Sanjaya said: Thus addressed by Arjuna, Krishna drove the finest chariot and stationed it between the two armies.", lifeApplication: "Krishna doesn't argue or question — he simply does what Arjuna asks. Great partners and mentors don't impose their agenda. They position you where you need to be. When someone you trust asks for something, sometimes the best thing is to simply help without adding your opinion.", theme: "Supportive Action" },
  "1.25": { sanskrit: "भीष्मद्रोणप्रमुखतः सर्वेषां च महीक्षिताम्।\nउवाच पार्थ पश्यैतान्समवेतान्कुरूनिति॥", transliteration: "Bhīṣma-droṇa-pramukhataḥ sarveṣāṁ ca mahīkṣitām\nUvāca pārtha paśyaitān samavetān kurūn iti", meaning: "In the presence of Bhishma, Drona, and all the rulers, Krishna said: O Arjuna, behold these Kurus assembled here.", lifeApplication: "Krishna says simply: 'Look.' Before teaching begins, observation must happen. Before you can solve a problem, you need to truly see it — not the version you imagined, but the reality in front of you. Most mistakes come from acting on assumptions instead of observations.", theme: "See Reality" },
  "1.26": { sanskrit: "तत्रापश्यत्स्थितान्पार्थः पितॄनथ पितामहान्।\nआचार्यान्मातुलान्भ्रातॄन्पुत्रान्पौत्रान्सखींस्तथा॥", transliteration: "Tatrāpaśyat sthitān pārthaḥ pitṝn atha pitāmahān\nĀcāryān mātulān bhrātṝn putrān pautrān sakhīṁs tathā", meaning: "There Arjuna saw standing before him — fathers, grandfathers, teachers, uncles, brothers, sons, grandsons, and friends.", lifeApplication: "This is the moment everything changes. Arjuna expected to see enemies. Instead, he sees family. In your own conflicts, look again — the person on the other side of the argument might be someone you care about. This recognition doesn't make you weak. It makes you human.", theme: "Seeing the Human" },
  "1.27": { sanskrit: "श्वशुरान्सुहृदश्चैव सेनयोरुभयोरपि।\nतान्समीक्ष्य स कौन्तेयः सर्वान्बन्धूनवस्थितान्॥", transliteration: "Śvaśurān suhṛdaś caiva senayor ubhayor api\nTān samīkṣya sa kaunteyaḥ sarvān bandhūn avasthitān", meaning: "He saw fathers-in-law and friends in both armies. Seeing all these relatives standing before him...", lifeApplication: "The conflict isn't between strangers — it's between people who share history, bonds, and blood. Most workplace conflicts, family disputes, and partnership breakdowns have this same painful quality. The hardest fights are always with people who matter to you.", theme: "The Hardest Conflicts" },
  "1.28": { sanskrit: "अर्जुन उवाच\nदृष्ट्वेमं स्वजनं कृष्ण युयुत्सुं समुपस्थितम्।\nसीदन्ति मम गात्राणि मुखं च परिशुष्यति॥", transliteration: "Arjuna uvāca\nDṛṣṭvemaṁ sva-janaṁ kṛṣṇa yuyutsuṁ samupasthitam\nSīdanti mama gātrāṇi mukhaṁ ca pariśuṣyati", meaning: "Arjuna said: O Krishna, seeing my own kinsmen arrayed and eager to fight, my limbs quail, my mouth goes dry.", lifeApplication: "The greatest warrior of his age is having a full anxiety attack. His body is shutting down. This is not weakness. This is what it feels like to face a genuinely hard decision with integrity. If you've ever felt paralyzed before a major choice, know that even legends tremble. The courage isn't in the absence of fear.", theme: "Facing Fear" },
  "1.29": { sanskrit: "वेपथुश्च शरीरे मे रोमहर्षश्च जायते।\nगाण्डीवं स्रंसते हस्तात्त्वक्चैव परिदह्यते॥", transliteration: "Vepathuś ca śarīre me romaharṣaś ca jāyate\nGāṇḍīvaṁ sraṁsate hastāt tvak caiva paridahyate", meaning: "My whole body trembles, my hair stands on end, my bow slips from my hand, and my skin burns all over.", lifeApplication: "Arjuna describes classic symptoms of acute stress — trembling, goosebumps, losing grip, burning sensation. Your body keeps the score. When you're facing something morally complex, your body often knows before your mind catches up. Don't ignore physical signals of distress.", theme: "Body Speaks Truth" },
  "1.30": { sanskrit: "न च शक्नोम्यवस्थातुं भ्रमतीव च मे मनः।\nनिमित्तानि च पश्यामि विपरीतानि केशव॥", transliteration: "Na ca śaknomy avasthātuṁ bhramatīva ca me manaḥ\nNimittāni ca paśyāmi viparītāni keśava", meaning: "I cannot stand steady, my mind is reeling. I see adverse omens, O Keshava.", lifeApplication: "A spiraling mind — unable to stay still, seeing bad signs everywhere, catastrophizing. When you're in this state, recognize it for what it is: your nervous system in overdrive, not reality. The omens Arjuna sees are projections of his fear, not prophecies.", theme: "When the Mind Spirals" },
  "1.31": { sanskrit: "न च श्रेयोऽनुपश्यामि हत्वा स्वजनमाहवे।\nन काङ्क्षे विजयं कृष्ण न च राज्यं सुखानि च॥", transliteration: "Na ca śreyo 'nupaśyāmi hatvā sva-janam āhave\nNa kāṅkṣe vijayaṁ kṛṣṇa na ca rājyaṁ sukhāni ca", meaning: "I see no good in killing my own relatives in battle. I desire neither victory, O Krishna, nor kingdom, nor pleasures.", lifeApplication: "Arjuna questions the very goal. 'What's the point of winning if I lose everything that matters?' This is one of the most honest questions anyone can ask. Before chasing any goal — a promotion, wealth, status — ask yourself: at what cost? Some victories aren't worth the price.", theme: "Questioning the Goal" },
  "1.32": { sanskrit: "किं नो राज्येन गोविन्द किं भोगैर्जीवितेन वा।\nयेषामर्थे काङ्क्षितं नो राज्यं भोगाः सुखानि च॥", transliteration: "Kiṁ no rājyena govinda kiṁ bhogair jīvitena vā\nYeṣām arthe kāṅkṣitaṁ no rājyaṁ bhogāḥ sukhāni ca", meaning: "Of what use is kingdom to us, O Govinda, of what use enjoyment or even life? Those for whose sake we desire kingdom, enjoyment, and pleasure...", lifeApplication: "Everything we chase — money, success, comfort — we chase for the people we love. If pursuing those things destroys the relationships, what was the point? Keep the 'why' connected to the 'what.' Success without meaningful relationships is a hollow trophy.", theme: "Success Without Purpose" },
  "1.33": { sanskrit: "त इमेऽवस्थिता युद्धे प्राणांस्त्यक्त्वा धनानि च।\nआचार्याः पितरः पुत्रास्तथैव च पितामहाः॥", transliteration: "Ta ime 'vasthitā yuddhe prāṇāṁs tyaktvā dhanāni ca\nĀcāryāḥ pitaraḥ putrās tathaiva ca pitāmahāḥ", meaning: "...teachers, fathers, sons, grandfathers — they stand here ready to give up their lives and wealth in battle.", lifeApplication: "Everyone in this conflict is sacrificing something. In any dispute, remember: the other side is also paying a price. Empathy doesn't mean agreement — it means recognizing that others are also suffering, also risking, also afraid.", theme: "Shared Sacrifice" },
  "1.34": { sanskrit: "मातुलाः श्वशुराः पौत्राः श्यालाः सम्बन्धिनस्तथा।\nएतान्न हन्तुमिच्छामि घ्नतोऽपि मधुसूदन॥", transliteration: "Mātulāḥ śvaśurāḥ pautrāḥ śyālāḥ sambandhinastathā\nEtān na hantum icchāmi ghnato 'pi madhusūdana", meaning: "Uncles, fathers-in-law, grandsons, brothers-in-law, and other relatives — I do not wish to kill them even if they attack me, O Madhusudana.", lifeApplication: "Arjuna draws a line: 'Even if they attack me first, I won't retaliate.' There are times when not fighting back is the bravest choice. Not every provocation deserves a response. Not every attack requires a counterattack. Sometimes the highest strength is restraint.", theme: "The Courage of Restraint" },
  "1.35": { sanskrit: "अपि त्रैलोक्यराज्यस्य हेतोः किं नु महीकृते।\nनिहत्य धार्तराष्ट्रान्नः का प्रीतिः स्याज्जनार्दन॥", transliteration: "Api trailokya-rājyasya hetoḥ kiṁ nu mahīkṛte\nNihatya dhārtarāṣṭrān naḥ kā prītiḥ syāj janārdana", meaning: "Even for the sovereignty of the three worlds, let alone this earth — what pleasure could we derive from killing the sons of Dhritarashtra?", lifeApplication: "Arjuna scales the thought experiment to its extreme: even ruling the entire universe wouldn't be worth this. When evaluating any opportunity, push the reward to its maximum and ask: is even the best possible outcome worth the cost? If not at the extreme, definitely not at the current scale.", theme: "The Extreme Test" },
  "1.36": { sanskrit: "पापमेवाश्रयेदस्मान्हत्वैतानाततायिनः।\nतस्मान्नार्हा वयं हन्तुं धार्तराष्ट्रान्सबान्धवान्॥", transliteration: "Pāpam evāśrayed asmān hatvaitān ātatāyinaḥ\nTasmān nārhā vayaṁ hantuṁ dhārtarāṣṭrān sa-bāndhavān", meaning: "Sin alone would come to us if we kill these aggressors. Therefore, we should not kill the sons of Dhritarashtra and our relatives.", lifeApplication: "Arjuna's moral reasoning: even if they're aggressors, fighting them will harm us spiritually. There's wisdom here for modern conflicts too. Winning a fight through unethical means doesn't make you the winner — it makes you someone who has to live with what you did.", theme: "Moral Cost of Winning" },
  "1.37": { sanskrit: "स्वजनं हि कथं हत्वा सुखिनः स्याम माधव।\nयद्यप्येते न पश्यन्ति लोभोपहतचेतसः॥", transliteration: "Sva-janaṁ hi kathaṁ hatvā sukhinaḥ syāma mādhava\nYady apy ete na paśyanti lobhopahata-cetasaḥ", meaning: "How can we be happy by killing our own people, O Madhava? Even though their minds are overtaken by greed and they see no fault...", lifeApplication: "Arjuna makes a crucial distinction: even though they're wrong, even though greed has blinded them — it doesn't justify destroying them. In your life, just because someone is clearly wrong doesn't automatically make aggression the right response. Being right doesn't license cruelty.", theme: "Right Doesn't License Cruelty" },
  "1.38": { sanskrit: "कुलक्षये प्रणश्यन्ति कुलधर्माः सनातनाः।\nधर्मे नष्टे कुलं कृत्स्नमधर्मोऽभिभवत्युत॥", transliteration: "Kula-kṣaye praṇaśyanti kula-dharmāḥ sanātanāḥ\nDharme naṣṭe kulaṁ kṛtsnam adharmo 'bhibhavaty uta", meaning: "With the destruction of a family, its ancient traditions perish. When dharma is lost, the whole family is overtaken by unrighteousness.", lifeApplication: "Arjuna thinks systemically: destroying families destroys their values and traditions, which creates a cycle of moral decay. Before disrupting any system — a team, a community, a culture — consider what invisible traditions and values you might also be destroying.", theme: "Systemic Thinking" },
  "1.39": { sanskrit: "अधर्माभिभवात्कृष्ण प्रदुष्यन्ति कुलस्त्रियः।\nस्त्रीषु दुष्टासु वार्ष्णेय जायते वर्णसंकरः॥", transliteration: "Adharmābhibhavāt kṛṣṇa praduṣyanti kula-striyaḥ\nStrīṣu duṣṭāsu vārṣṇeya jāyate varṇa-saṅkaraḥ", meaning: "When unrighteousness prevails, O Krishna, the women of the family become corrupted, and from the corruption of women comes the confusion of social order.", lifeApplication: "Arjuna traces the cascading consequences of moral collapse through generations. Every action has downstream effects far beyond what we initially see. When making decisions, trace the chain of consequences — not just the first order, but the second and third order effects.", theme: "Cascading Consequences" },
  "1.40": { sanskrit: "संकरो नरकायैव कुलघ्नानां कुलस्य च।\nपतन्ति पितरो ह्येषां लुप्तपिण्डोदकक्रियाः॥", transliteration: "Saṅkaro narakāyaiva kula-ghnānāṁ kulasya ca\nPatanti pitaro hy eṣāṁ lupta-piṇḍodaka-kriyāḥ", meaning: "Such social confusion leads to hell for both the destroyers of the family and the family itself. The ancestors fall, deprived of their offerings.", lifeApplication: "Actions echo beyond your generation. When you neglect traditions, cut corners ethically, or prioritize short-term gain over long-term integrity, you don't just affect yourself — you affect those who came before you and those who'll come after. Honor the chain you're part of.", theme: "Legacy" },
  "1.41": { sanskrit: "दोषैरेतैः कुलघ्नानां वर्णसंकरकारकैः।\nउत्साद्यन्ते जातिधर्माः कुलधर्माश्च शाश्वताः॥", transliteration: "Doṣair etaiḥ kula-ghnānāṁ varṇa-saṅkara-kārakaiḥ\nUtsādyante jāti-dharmāḥ kula-dharmāś ca śāśvatāḥ", meaning: "By the misdeeds of those who destroy families, causing confusion of social order, the eternal community traditions and family values are demolished.", lifeApplication: "Institutions, traditions, and cultural practices that took generations to build can be destroyed in a moment of carelessness. Whether it's a company culture, a family tradition, or a community value — be mindful of what you're dismantling. Some things, once broken, can't be rebuilt.", theme: "Respect What Was Built" },
  "1.42": { sanskrit: "उत्सन्नकुलधर्माणां मनुष्याणां जनार्दन।\nनरके नियतं वासो भवतीत्यनुशुश्रुम॥", transliteration: "Utsanna-kula-dharmāṇāṁ manuṣyāṇāṁ janārdana\nNarake niyataṁ vāso bhavatīty anuśuśruma", meaning: "O Janardana, we have heard that the dwelling in hell is certain for those whose family traditions have been destroyed.", lifeApplication: "Arjuna cites what he was taught — tradition, scripture, inherited wisdom. There's value in respecting what those before you learned. But as the Gita will later reveal, clinging too rigidly to inherited beliefs without questioning them is its own trap. Honor tradition but think for yourself.", theme: "Tradition vs. Thinking" },
  "1.43": { sanskrit: "अहो बत महत्पापं कर्तुं व्यवसिता वयम्।\nयद्राज्यसुखलोभेन हन्तुं स्वजनमुद्यताः॥", transliteration: "Aho bata mahat pāpaṁ kartuṁ vyavasitā vayam\nYad rājya-sukha-lobhena hantuṁ sva-janam udyatāḥ", meaning: "Alas, what a great sin we have resolved to commit — driven by greed for royal pleasure, we are prepared to kill our own people.", lifeApplication: "A moment of devastating self-awareness: 'We've been so consumed by what we want that we forgot what we're about to destroy.' This is the wake-up call everyone needs before a destructive action. When ambition makes you willing to harm others, something has gone deeply wrong.", theme: "The Wake-Up Call" },
  "1.44": { sanskrit: "यदि मामप्रतीकारमशस्त्रं शस्त्रपाणयः।\nधार्तराष्ट्रा रणे हन्युस्तन्मे क्षेमतरं भवेत्॥", transliteration: "Yadi mām apratīkāram aśastraṁ śastra-pāṇayaḥ\nDhārtarāṣṭrā raṇe hanyus tan me kṣemataraṁ bhavet", meaning: "It would be better for me if the sons of Dhritarashtra, weapons in hand, were to kill me unarmed and unresisting on the battlefield.", lifeApplication: "Arjuna would rather die than fight. This isn't cowardice — it's moral conviction taken to its extreme. Sometimes the willingness to absorb a loss rather than compromise your values is the highest form of integrity. But as Krishna will teach, this too can be a form of escapism.", theme: "Conviction or Escapism?" },
  "1.45": { sanskrit: "सञ्जय उवाच\nएवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत्।\nविसृज्य सशरं चापं शोकसंविग्नमानसः॥", transliteration: "Sañjaya uvāca\nEvam uktvārjunaḥ saṅkhye rathopastha upāviśat\nVisṛjya sa-śaraṁ cāpaṁ śoka-saṁvigna-mānasaḥ", meaning: "Sanjaya said: Having spoken thus on the battlefield, Arjuna cast aside his bow and arrows and sat down on the seat of his chariot, his mind overwhelmed with grief.", lifeApplication: "Chapter 1 ends with surrender — not to God, but to despair. Arjuna drops his weapons and gives up. This is the lowest point. And it's exactly where the teaching begins. In your life, hitting rock bottom isn't the end of the story. It's the setup. Every breakdown is a teacher arriving.", theme: "The Darkest Moment" },
  "1.46": { sanskrit: "ॐ तत्सदिति श्रीमद्भगवद्गीतासूपनिषत्सु ब्रह्मविद्यायां योगशास्त्रे\nश्रीकृष्णार्जुनसंवादे अर्जुनविषादयोगो नाम प्रथमोऽध्यायः॥", transliteration: "Oṁ tat sad iti śrīmad-bhagavad-gītāsūpaniṣatsu brahma-vidyāyāṁ yoga-śāstre\nŚrī-kṛṣṇārjuna-saṁvāde arjuna-viṣāda-yogo nāma prathamo 'dhyāyaḥ", meaning: "Thus ends the first chapter of the Bhagavad Gita, entitled 'The Yoga of Arjuna's Despondency,' in the Upanishad of the divine science of yoga, the dialogue between Sri Krishna and Arjuna.", lifeApplication: "The Gita calls Arjuna's grief a 'yoga' — a spiritual discipline. Suffering isn't just suffering. It's a form of practice, a path to awakening. The chapter that began with a king's anxious question ends with a warrior's complete collapse — and that collapse is called sacred. Your struggles are not separate from your spiritual life. They ARE your spiritual life.", theme: "Suffering as Practice" },
  "1.47": { sanskrit: "सञ्जय उवाच\nतं तथा कृपयाविष्टमश्रुपूर्णाकुलेक्षणम्।\nविषीदन्तमिदं वाक्यमुवाच मधुसूदनः॥", transliteration: "Sañjaya uvāca\nTaṁ tathā kṛpayāviṣṭam aśru-pūrṇākulekṣaṇam\nViṣīdantam idaṁ vākyam uvāca madhusūdanaḥ", meaning: "Sanjaya said: To him who was thus overcome with compassion, whose eyes were filled with tears and who was despondent, Krishna spoke these words.", lifeApplication: "This verse is actually 2.1 in most editions and bridges to Chapter 2. Krishna sees Arjuna broken and begins to speak. The greatest teachings in history have come to people who were at their lowest. You don't need to have it together to receive wisdom. You just need to be open.", theme: "Ready to Receive" },
  "2.1": { sanskrit: "सञ्जय उवाच\nतं तथा कृपयाविष्टमश्रुपूर्णाकुलेक्षणम्।\nविषीदन्तमिदं वाक्यमुवाच मधुसूदनः॥", transliteration: "Sañjaya uvāca\nTaṁ tathā kṛpayāviṣṭam aśru-pūrṇākulekṣaṇam\nViṣīdantam idaṁ vākyam uvāca madhusūdanaḥ", meaning: "Sanjaya said: To him who was overcome with compassion, eyes filled with tears, despondent — Krishna spoke these words.", lifeApplication: "Krishna doesn't judge Arjuna for crying. He meets him exactly where he is — broken and confused — and begins teaching from that place. The best teachers and leaders don't wait for you to have it together. They show up when you don't.", theme: "Compassionate Teaching" },
  "2.2": { sanskrit: "श्रीभगवानुवाच\nकुतस्त्वा कश्मलमिदं विषमे समुपस्थितम्।\nअनार्यजुष्टमस्वर्ग्यमकीर्तिकरमर्जुन॥", transliteration: "Śrī bhagavān uvāca\nKutas tvā kaśmalam idaṁ viṣame samupasthitam\nAnārya-juṣṭam asvargyam akīrti-karam arjuna", meaning: "The Supreme Lord said: Where has this weakness come from at this critical hour? It is unworthy, disgraceful, and will not lead to higher realms, O Arjuna.", lifeApplication: "Krishna's first words are blunt: this isn't the time for collapse. Sometimes compassion means being direct. A good mentor doesn't always comfort — sometimes they challenge you exactly when you want to give up. The kindest thing someone can say might be: 'You're better than this.'", theme: "Tough Love" },
  "2.3": { sanskrit: "क्लैब्यं मा स्म गमः पार्थ नैतत्त्वय्युपपद्यते।\nक्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप॥", transliteration: "Klaibyaṁ mā sma gamaḥ pārtha naitat tvayy upapadyate\nKṣudraṁ hṛdaya-daurbalyaṁ tyaktvottiṣṭha parantapa", meaning: "Do not yield to unmanliness, O Arjuna. It does not become you. Abandon this petty weakness of heart and arise, O scorcher of enemies.", lifeApplication: "Krishna says: get up. You are more capable than you're acting right now. We all have moments where we sell ourselves short, where comfort feels safer than courage. Recognize when you're making yourself small — and choose to stand up anyway.", theme: "Rise Up" },
  "2.4": { sanskrit: "अर्जुन उवाच\nकथं भीष्ममहं सङ्ख्ये द्रोणं च मधुसूदन।\nइषुभिः प्रतियोत्स्यामि पूजार्हावरिसूदन॥", transliteration: "Arjuna uvāca\nKathaṁ bhīṣmam ahaṁ saṅkhye droṇaṁ ca madhusūdana\nIṣubhiḥ pratiyotsyāmi pūjārhāv arisūdana", meaning: "Arjuna said: How can I fight with arrows against Bhishma and Drona in battle? They are worthy of worship, O Madhusudana.", lifeApplication: "Arjuna's dilemma is relatable: how do you go against people you respect? A mentor who's now blocking your path. A parent whose expectations conflict with your calling. Respect for someone doesn't mean you must follow their path. You can honor them while choosing your own.", theme: "Respecting While Diverging" },
  "2.5": { sanskrit: "गुरूनहत्वा हि महानुभावान्\nश्रेयो भोक्तुं भैक्ष्यमपीह लोके।\nहत्वार्थकामांस्तु गुरूनिहैव\nभुञ्जीय भोगान्रुधिरप्रदिग्धान्॥", transliteration: "Gurūn ahatvā hi mahānubhāvān\nŚreyo bhoktuṁ bhaikṣyam apīha loke\nHatvārtha-kāmāṁs tu gurūn ihaiva\nBhuñjīya bhogān rudhira-pradigdhān", meaning: "It would be better to live in this world by begging than to enjoy pleasures stained with the blood of my teachers.", lifeApplication: "Arjuna would rather be poor than successful through betrayal. There's a powerful principle here: don't build your success on someone else's destruction. If your advancement requires harming the people who helped you grow, the cost is too high. Find another way.", theme: "Integrity Over Ambition" },
  "2.6": { sanskrit: "न चैतद्विद्मः कतरन्नो गरीयो\nयद्वा जयेम यदि वा नो जयेयुः।\nयानेव हत्वा न जिजीविषामस्\nतेऽवस्थिताः प्रमुखे धार्तराष्ट्राः॥", transliteration: "Na caitad vidmaḥ kataran no garīyo\nYad vā jayema yadi vā no jayeyuḥ\nYān eva hatvā na jijīviṣāmas\nTe 'vasthitāḥ pramukhe dhārtarāṣṭrāḥ", meaning: "We do not even know which is better — to conquer them or be conquered by them. The sons of Dhritarashtra, whom if we killed we would not wish to live, stand before us.", lifeApplication: "The paralysis of genuinely not knowing the right choice. Both options seem terrible. This is the most honest form of moral complexity. When you face a decision where every option has a cost, don't pretend there's an easy answer. Sit with the difficulty. Clarity often comes after, not before, the struggle.", theme: "Sitting With Uncertainty" },
  "2.7": { sanskrit: "कार्पण्यदोषोपहतस्वभावः\nपृच्छामि त्वां धर्मसम्मूढचेताः।\nयच्छ्रेयः स्यान्निश्चितं ब्रूहि तन्मे\nशिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम्॥", transliteration: "Kārpaṇya-doṣopahata-svabhāvaḥ\nPṛcchāmi tvāṁ dharma-sammūḍha-cetāḥ\nYac chreyaḥ syān niścitaṁ brūhi tan me\nŚiṣyas te 'haṁ śādhi māṁ tvāṁ prapannam", meaning: "I am afflicted by weakness and confused about my duty. Tell me decisively what is best. I am Your disciple — teach me, for I have surrendered to You.", lifeApplication: "Three acts of courage: admitting you're lost, asking clearly for help, and surrendering ego. 'I am your student — teach me.' The fastest path to growth isn't pretending you know everything. It's saying: 'I'm stuck. I need guidance. I'm ready to learn.'", theme: "Surrendering Ego" },
  "2.8": { sanskrit: "न हि प्रपश्यामि ममापनुद्याद्\nयच्छोकमुच्छोषणमिन्द्रियाणाम्।\nअवाप्य भूमावसपत्नमृद्धं\nराज्यं सुराणामपि चाधिपत्यम्॥", transliteration: "Na hi prapaśyāmi mamāpanudyād\nYac chokam ucchoṣaṇam indriyāṇām\nAvāpya bhūmāv asapatnam ṛddhaṁ\nRājyaṁ surāṇām api cādhipatyam", meaning: "I find nothing that can remove this grief which dries up my senses — not even unrivaled prosperity on earth or sovereignty over the gods.", lifeApplication: "Arjuna names a truth we all eventually face: some forms of suffering can't be solved by external success. No amount of money, power, or achievement can fix an inner crisis of purpose. The solution to a spiritual problem is never material. It requires a different kind of work entirely.", theme: "Beyond Material Solutions" },
  "2.9": { sanskrit: "सञ्जय उवाच\nएवमुक्त्वा हृषीकेशं गुडाकेशः परन्तप।\nन योत्स्य इति गोविन्दमुक्त्वा तूष्णीं बभूव ह॥", transliteration: "Sañjaya uvāca\nEvam uktvā hṛṣīkeśaṁ guḍākeśaḥ parantapa\nNa yotsya iti govindam uktvā tūṣṇīṁ babhūva ha", meaning: "Sanjaya said: Having spoken thus to Krishna, Arjuna said 'I will not fight' and fell silent.", lifeApplication: "After pouring out his heart, Arjuna goes quiet. Sometimes silence is the most powerful thing that can follow a confession. After expressing everything you feel, there's nothing left to do but wait. In that silence, wisdom arrives.", theme: "The Power of Silence" },
  "2.10": { sanskrit: "तमुवाच हृषीकेशः प्रहसन्निव भारत।\nसेनयोरुभयोर्मध्ये विषीदन्तमिदं वचः॥", transliteration: "Tam uvāca hṛṣīkeśaḥ prahasan-niva bhārata\nSenayor ubhayor madhye viṣīdantam idaṁ vacaḥ", meaning: "O Bharata, to him who was despondent between the two armies, Krishna spoke with a smile, as if laughing.", lifeApplication: "Krishna smiles. In the middle of Arjuna's existential crisis, Krishna is not panicked. A great mentor holds space for your chaos without being consumed by it. Their calm doesn't mean they don't care — it means they see something you can't yet: that you'll get through this.", theme: "Calm in Chaos" },
  "2.11": { sanskrit: "श्रीभगवानुवाच\nअशोच्यानन्वशोचस्त्वं प्रज्ञावादांश्च भाषसे।\nगतासूनगतासूंश्च नानुशोचन्ति पण्डिताः॥", transliteration: "Śrī bhagavān uvāca\nAśocyān anvaśocas tvaṁ prajñā-vādāṁś ca bhāṣase\nGatāsūn agatāsūṁś ca nānuśocanti paṇḍitāḥ", meaning: "The Lord said: You grieve for those who should not be grieved for, yet speak words of wisdom. The wise grieve neither for the living nor the dead.", lifeApplication: "Krishna's diagnosis: you're saying smart things but acting from emotion, not wisdom. How often do we know the right answer but can't act on it? The Gita's entire teaching is about closing this gap between knowing and doing.", theme: "Knowledge vs. Action" },
  "2.12": { sanskrit: "न त्वेवाहं जातु नासं न त्वं नेमे जनाधिपाः।\nन चैव न भविष्यामः सर्वे वयमतः परम्॥", transliteration: "Na tv evāhaṁ jātu nāsaṁ na tvaṁ neme janādhipāḥ\nNa caiva na bhaviṣyāmaḥ sarve vayam ataḥ param", meaning: "There was never a time when I did not exist, nor you, nor these rulers. And there will never be a time when we cease to exist.", lifeApplication: "The first metaphysical truth: consciousness is eternal. Whether you interpret this literally or metaphorically, there's practical power in it — the essential 'you' is not your job title, your bank balance, or your current crisis. Those are temporary forms. What you truly are persists through all changes.", theme: "The Eternal Self" },
  "2.13": { sanskrit: "देहिनोऽस्मिन्यथा देहे कौमारं यौवनं जरा।\nतथा देहान्तरप्राप्तिर्धीरस्तत्र न मुह्यति॥", transliteration: "Dehino 'smin yathā dehe kaumāraṁ yauvanaṁ jarā\nTathā dehāntara-prāptir dhīras tatra na muhyati", meaning: "Just as the embodied soul passes through childhood, youth, and old age in this body, so does it pass into another body. The wise are not deluded by this.", lifeApplication: "You've already 'died' many times — the child you were, the teenager, the young adult. Each phase ended completely, yet you persisted. Career transitions, identity shifts, the end of chapters — these are natural progressions, not tragedies. The wise don't panic at transitions.", theme: "Transitions Are Natural" },
  "2.14": { sanskrit: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत॥", transliteration: "Mātrā-sparśās tu kaunteya śītoṣṇa-sukha-duḥkha-dāḥ\nĀgamāpāyino 'nityās tāṁs titikṣasva bhārata", meaning: "The contact of senses with objects gives rise to cold and heat, pleasure and pain. They come and go and are impermanent. Bear them patiently, O Bharata.", lifeApplication: "Bad days, criticism, failed deployments, rejections — temporary. So are the highs. Training yourself to stay steady through both builds an unshakable foundation. Next time something disrupts your peace, pause: this too will pass.", theme: "Equanimity" },
  "2.15": { sanskrit: "यं हि न व्यथयन्त्येते पुरुषं पुरुषर्षभ।\nसमदुःखसुखं धीरं सोऽमृतत्वाय कल्पते॥", transliteration: "Yaṁ hi na vyathayanty ete puruṣaṁ puruṣarṣabha\nSama-duḥkha-sukhaṁ dhīraṁ so 'mṛtatvāya kalpate", meaning: "The person who is not disturbed by pleasure and pain, who remains steady — that person is fit for immortality.", lifeApplication: "Emotional stability isn't about feeling nothing — it's about not being controlled by feelings. The person who can receive praise without inflating and criticism without deflating is genuinely free. This steadiness is a skill you can build with daily practice.", theme: "Emotional Resilience" },
  "2.16": { sanskrit: "नासतो विद्यते भावो नाभावो विद्यते सतः।\nउभयोरपि दृष्टोऽन्तस्त्वनयोस्तत्त्वदर्शिभिः॥", transliteration: "Nāsato vidyate bhāvo nābhāvo vidyate sataḥ\nUbhayor api dṛṣṭo 'ntas tv anayos tattva-darśibhiḥ", meaning: "The unreal never comes into being, and the real never ceases to be. The conclusion about both has been seen by the seers of truth.", lifeApplication: "What's real can't be destroyed. What's unreal was never there. Your anxiety about an imagined future? Unreal. Your regret about a reconstructed past? Unreal. The only thing that's real is this present moment and the awareness experiencing it.", theme: "Real vs. Unreal" },
  "2.17": { sanskrit: "अविनाशि तु तद्विद्धि येन सर्वमिदं ततम्।\nविनाशमव्ययस्यास्य न कश्चित्कर्तुमर्हति॥", transliteration: "Avināśi tu tad viddhi yena sarvam idaṁ tatam\nVināśam avyayasyāsya na kaścit kartum arhati", meaning: "Know that which pervades the entire body to be indestructible. No one can cause the destruction of the imperishable soul.", lifeApplication: "There's a core in you that no failure, no rejection, no loss can touch. Not your ego or your self-image — something deeper. The part that observes your thoughts, that witnesses your emotions. That observer is untouchable. Knowing this changes how you face everything.", theme: "The Untouchable Core" },
  "2.18": { sanskrit: "अन्तवन्त इमे देहा नित्यस्योक्ताः शरीरिणः।\nअनाशिनोऽप्रमेयस्य तस्माद्युध्यस्व भारत॥", transliteration: "Antavanta ime dehā nityasyoktāḥ śarīriṇaḥ\nAnāśino 'prameyasya tasmād yudhyasva bhārata", meaning: "These bodies of the eternal, indestructible, and immeasurable soul are said to have an end. Therefore fight, O Bharata.", lifeApplication: "Krishna's first practical conclusion: since the essential self is eternal, and bodies are temporary — don't let fear of physical consequences paralyze you from doing what's right. Your current discomfort is finite. Your integrity is permanent. Act accordingly.", theme: "Act Despite Fear" },
  "2.19": { sanskrit: "य एनं वेत्ति हन्तारं यश्चैनं मन्यते हतम्।\nउभौ तौ न विजानीतो नायं हन्ति न हन्यते॥", transliteration: "Ya enaṁ vetti hantāraṁ yaś cainaṁ manyate hatam\nUbhau tau na vijānīto nāyaṁ hanti na hanyate", meaning: "One who thinks the soul kills, and one who thinks it is killed — both are ignorant. The soul neither kills nor is killed.", lifeApplication: "Beyond the drama of conflict, there's a deeper reality untouched by it. This doesn't justify harm — it reframes your perspective. When you're caught in the intensity of a situation, zoom out. The eternal part of you is not defined by this moment's struggle.", theme: "Perspective Shift" },
  "2.20": { sanskrit: "न जायते म्रियते वा कदाचिन्\nनायं भूत्वा भविता वा न भूयः।\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे॥", transliteration: "Na jāyate mriyate vā kadācin\nNāyaṁ bhūtvā bhavitā vā na bhūyaḥ\nAjo nityaḥ śāśvato 'yaṁ purāṇo\nNa hanyate hanyamāne śarīre", meaning: "The soul is never born, nor does it ever die. It is unborn, eternal, ever-existing, and primeval. It is not slain when the body is slain.", lifeApplication: "One of the most quoted verses in all of Hindu philosophy. Practically: your identity is not your current role, your current body, or your current phase of life. These will all change. The 'you' that has been consistent through every transformation — that's what's real. Build your confidence on that foundation, not on circumstances.", theme: "Eternal Identity" },
  "2.21": { sanskrit: "वेदाविनाशिनं नित्यं य एनमजमव्ययम्।\nकथं स पुरुषः पार्थ कं घातयति हन्ति कम्॥", transliteration: "Vedāvināśinaṁ nityaṁ ya enam ajam avyayam\nKathaṁ sa puruṣaḥ pārtha kaṁ ghātayati hanti kam", meaning: "One who knows the soul to be indestructible, eternal, unborn, and immutable — how can that person kill or cause anyone to kill?", lifeApplication: "When you truly understand that the essential self is beyond harm, fear loses its grip. This isn't about recklessness — it's about operating from a place deeper than anxiety. The person who knows their core is untouchable acts with a freedom that others can't.", theme: "Freedom From Fear" },
  "2.22": { sanskrit: "वासांसि जीर्णानि यथा विहाय\nनवानि गृह्णाति नरोऽपराणि।\nतथा शरीराणि विहाय जीर्णा\nन्यन्यानि संयाति नवानि देही॥", transliteration: "Vāsāṁsi jīrṇāni yathā vihāya\nNavāni gṛhṇāti naro 'parāṇi\nTathā śarīrāṇi vihāya jīrṇāny\nAnyāni saṁyāti navāni dehī", meaning: "Just as a person casts off worn-out garments and puts on new ones, so the embodied self casts off worn-out bodies and enters new ones.", lifeApplication: "Change is not loss — it's renewal. When a chapter of your life ends — a job, a relationship, a phase of learning — you're shedding what no longer fits. Embrace transitions instead of fearing them. Every ending is a doorway.", theme: "Change & Renewal" },
  "2.23": { sanskrit: "नैनं छिन्दन्ति शस्त्राणि नैनं दहति पावकः।\nन चैनं क्लेदयन्त्यापो न शोषयति मारुतः॥", transliteration: "Nainaṁ chindanti śastrāṇi nainaṁ dahati pāvakaḥ\nNa cainaṁ kledayanty āpo na śoṣayati mārutaḥ", meaning: "Weapons cannot cut the soul, fire cannot burn it, water cannot wet it, and wind cannot dry it.", lifeApplication: "The most powerful things in your life — criticism, failure, rejection, loss — cannot touch your essential nature. They can hurt your ego, disrupt your plans, challenge your comfort. But the core of who you are remains unscathed. Remembering this during hard times is genuine strength.", theme: "Invulnerable Core" },
  "2.24": { sanskrit: "अच्छेद्योऽयमदाह्योऽयमक्लेद्योऽशोष्य एव च।\nनित्यः सर्वगतः स्थाणुरचलोऽयं सनातनः॥", transliteration: "Acchedyo 'yam adāhyo 'yam akledyo 'śoṣya eva ca\nNityaḥ sarvagataḥ sthāṇur acalo 'yaṁ sanātanaḥ", meaning: "The soul is unbreakable, incombustible, insoluble, and cannot be dried. It is eternal, all-pervading, unchangeable, immovable, and everlasting.", lifeApplication: "A comprehensive list of what can't happen to your true self. In practical terms: no market crash, no failed interview, no broken relationship, no public embarrassment can break what's actually you. Let this knowledge be your anchor.", theme: "Unbreakable" },
  "2.25": { sanskrit: "अव्यक्तोऽयमचिन्त्योऽयमविकार्योऽयमुच्यते।\nतस्मादेवं विदित्वैनं नानुशोचितुमर्हसि॥", transliteration: "Avyakto 'yam acintyo 'yam avikāryo 'yam ucyate\nTasmād evaṁ viditvainaṁ nānuśocitum arhasi", meaning: "The soul is said to be unmanifest, inconceivable, and unchangeable. Therefore, knowing this, you should not grieve.", lifeApplication: "Krishna's first conclusion after the metaphysical teaching: stop grieving. Not because grief is wrong, but because it's based on a misunderstanding. When you see the bigger picture — that change is natural and the essential self endures — the grip of grief naturally loosens.", theme: "Beyond Grief" },
  "2.26": { sanskrit: "अथ चैनं नित्यजातं नित्यं वा मन्यसे मृतम्।\nतथापि त्वं महाबाहो नैवं शोचितुमर्हसि॥", transliteration: "Atha cainaṁ nitya-jātaṁ nityaṁ vā manyase mṛtam\nTathāpi tvaṁ mahā-bāho naivaṁ śocitum arhasi", meaning: "Even if you believe the soul is repeatedly born and dies, even then you should not grieve, O mighty-armed one.", lifeApplication: "Krishna covers all bases: even if you don't accept the soul's eternity, grief still doesn't serve you. Whatever your philosophical framework, dwelling in sorrow doesn't change reality. At some point, you need to move from mourning to action.", theme: "Move Forward" },
  "2.27": { sanskrit: "जातस्य हि ध्रुवो मृत्युर्ध्रुवं जन्म मृतस्य च।\nतस्मादपरिहार्येऽर्थे न त्वं शोचितुमर्हसि॥", transliteration: "Jātasya hi dhruvo mṛtyur dhruvaṁ janma mṛtasya ca\nTasmād aparihārye 'rthe na tvaṁ śocitum arhasi", meaning: "For the born, death is certain; for the dead, birth is certain. Therefore, you should not grieve over the inevitable.", lifeApplication: "Don't waste energy resisting what's guaranteed. Change, loss, endings — they're built into the structure of existence. Direct your energy toward what you can influence: how you respond, what you build, who you become. Grieve what must be grieved, then act.", theme: "Accept the Inevitable" },
  "2.28": { sanskrit: "अव्यक्तादीनि भूतानि व्यक्तमध्यानि भारत।\nअव्यक्तनिधनान्येव तत्र का परिदेवना॥", transliteration: "Avyaktādīni bhūtāni vyakta-madhyāni bhārata\nAvyakta-nidhanāny eva tatra kā paridevanā", meaning: "All beings are unmanifest before birth, manifest in the middle, and unmanifest again after death. What is there to grieve about?", lifeApplication: "We emerge from mystery, briefly become visible, and return to mystery. Every project, every relationship, every career has this arc. Understanding this isn't nihilism — it's liberation. When you know the shape of things, you can participate fully without clinging desperately.", theme: "The Arc of Existence" },
  "2.29": { sanskrit: "आश्चर्यवत्पश्यति कश्चिदेनम्\nआश्चर्यवद्वदति तथैव चान्यः।\nआश्चर्यवच्चैनमन्यः शृणोति\nश्रुत्वाप्येनं वेद न चैव कश्चित्॥", transliteration: "Āścarya-vat paśyati kaścid enam\nĀścarya-vad vadati tathaiva cānyaḥ\nĀścarya-vac cainam anyaḥ śṛṇoti\nŚrutvāpy enaṁ veda na caiva kaścit", meaning: "Some see the soul as amazing, some describe it as amazing, some hear of it as amazing, yet even after hearing about it, no one truly knows it.", lifeApplication: "The deepest truths remain mysterious even after extensive study. This is humbling and liberating — you don't need to fully understand consciousness to benefit from exploring it. Stay curious without demanding complete answers. The mystery itself is the teacher.", theme: "Embrace Mystery" },
  "2.30": { sanskrit: "देही नित्यमवध्योऽयं देहे सर्वस्य भारत।\nतस्मात्सर्वाणि भूतानि न त्वं शोचितुमर्हसि॥", transliteration: "Dehī nityam avadhyo 'yaṁ dehe sarvasya bhārata\nTasmāt sarvāṇi bhūtāni na tvaṁ śocitum arhasi", meaning: "The soul dwelling in the body of every being is eternal and indestructible. Therefore, you should not grieve for any creature.", lifeApplication: "Krishna completes the first argument: because the soul is indestructible, your grief — while understandable — is misplaced. This doesn't trivialize pain. It reframes it. The people you love, the parts of yourself you fear losing — their essence endures. Grieve the form, but trust the substance.", theme: "Trust the Substance" },
  "2.31": { sanskrit: "स्वधर्ममपि चावेक्ष्य न विकम्पितुमर्हसि।\nधर्म्याद्धि युद्धाच्छ्रेयोऽन्यत्क्षत्रियस्य न विद्यते॥", transliteration: "Sva-dharmam api cāvekṣya na vikampitum arhasi\nDharmyād dhi yuddhāc chreyo 'nyat kṣatriyasya na vidyate", meaning: "Considering your own duty as a warrior, you should not waver. For a warrior, there is nothing more honorable than a righteous battle.", lifeApplication: "Now Krishna shifts from philosophy to duty. Whatever your role — engineer, parent, leader, student — you have a responsibility. When the moment calls for you to step up, reluctance based on personal comfort isn't noble. Know your dharma and meet it.", theme: "Know Your Duty" },
  "2.32": { sanskrit: "यदृच्छया चोपपन्नं स्वर्गद्वारमपावृतम्।\nसुखिनः क्षत्रियाः पार्थ लभन्ते युद्धमीदृशम्॥", transliteration: "Yadṛcchayā copapannaṁ svarga-dvāram apāvṛtam\nSukhinaḥ kṣatriyāḥ pārtha labhante yuddham īdṛśam", meaning: "Happy are the warriors who get such an unsought opportunity for battle, which opens the door to heaven.", lifeApplication: "The challenge in front of you isn't a punishment — it's an opportunity that found you. Not everyone gets the chance to face meaningful battles. When a hard but important challenge lands in your lap unsought, recognize it as a gift, not a burden.", theme: "Challenge as Opportunity" },
  "2.33": { sanskrit: "अथ चेत्त्वमिमं धर्म्यं सङ्ग्रामं न करिष्यसि।\nततः स्वधर्मं कीर्तिं च हित्वा पापमवाप्स्यसि॥", transliteration: "Atha cet tvam imaṁ dharmyaṁ saṅgrāmaṁ na kariṣyasi\nTataḥ sva-dharmaṁ kīrtiṁ ca hitvā pāpam avāpsyasi", meaning: "But if you do not fight this righteous battle, you will fail in your duty and reputation, and incur sin.", lifeApplication: "Inaction has consequences too. Not deciding is a decision. Not fighting for what's right is a choice with real costs — to your integrity, your reputation, and the people counting on you. Sometimes the only wrong move is no move at all.", theme: "The Cost of Inaction" },
  "2.34": { sanskrit: "अकीर्तिं चापि भूतानि कथयिष्यन्ति तेऽव्ययाम्।\nसम्भावितस्य चाकीर्तिर्मरणादतिरिच्यते॥", transliteration: "Akīrtiṁ cāpi bhūtāni kathayiṣyanti te 'vyayām\nSambhāvitasya cākīrtir maraṇād atiricyate", meaning: "People will forever speak of your dishonor, and for a respected person, dishonor is worse than death.", lifeApplication: "Your reputation is built over years and destroyed in moments of cowardice. For someone who has earned respect, walking away from responsibility when it matters most is a deeper wound than any physical one. Protect your integrity — it's the one thing people remember.", theme: "Protect Your Name" },
  "2.35": { sanskrit: "भयाद्रणादुपरतं मंस्यन्ते त्वां महारथाः।\nयेषां च त्वं बहुमतो भूत्वा यास्यसि लाघवम्॥", transliteration: "Bhayād raṇād uparataṁ maṁsyante tvāṁ mahārathāḥ\nYeṣāṁ ca tvaṁ bahu-mato bhūtvā yāsyasi lāghavam", meaning: "The great warriors will think you withdrew from battle out of fear, and those who once respected you will hold you in low esteem.", lifeApplication: "People don't always see your internal moral struggle. They see your actions. If you step back from something important, the world won't know it was a complex ethical dilemma — they'll assume you were afraid. Fair or not, this is reality. Consider how your choices look from the outside.", theme: "Perception Matters" },
  "2.36": { sanskrit: "अवाच्यवादांश्च बहून्वदिष्यन्ति तवाहिताः।\nनिन्दन्तस्तव सामर्थ्यं ततो दुःखतरं नु किम्॥", transliteration: "Avācya-vādāṁś ca bahūn vadiṣyanti tavāhitāḥ\nNindantas tava sāmarthyaṁ tato duḥkhataraṁ nu kim", meaning: "Your enemies will speak many unspeakable things about you, ridiculing your ability. What could be more painful than that?", lifeApplication: "Krishna uses Arjuna's pride strategically. Sometimes the fear of being mocked is a stronger motivator than philosophy. Know what drives you. If logic doesn't move you to action, sometimes imagining the alternative — the regret, the ridicule, the 'what if' — does.", theme: "Use What Motivates You" },
  "2.37": { sanskrit: "हतो वा प्राप्स्यसि स्वर्गं जित्वा वा भोक्ष्यसे महीम्।\nतस्मादुत्तिष्ठ कौन्तेय युद्धाय कृतनिश्चयः॥", transliteration: "Hato vā prāpsyasi svargaṁ jitvā vā bhokṣyase mahīm\nTasmād uttiṣṭha kaunteya yuddhāya kṛta-niścayaḥ", meaning: "If killed, you will attain heaven; if victorious, you will enjoy the earth. Therefore arise, O son of Kunti, resolved to fight.", lifeApplication: "A win-win frame: either outcome is good. If you take the leap and fail, you grow. If you succeed, you thrive. The only losing move is sitting on the sidelines. Apply this to any risk you're evaluating — what's the worst case? Usually, it's still growth.", theme: "Either Way You Win" },
  "2.38": { sanskrit: "सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ।\nततो युद्धाय युज्यस्व नैवं पापमवाप्स्यसि॥", transliteration: "Sukha-duḥkhe same kṛtvā lābhālābhau jayājayau\nTato yuddhāya yujyasva naivaṁ pāpam avāpsyasi", meaning: "Treating pleasure and pain, gain and loss, victory and defeat alike — then fight. You will incur no sin.", lifeApplication: "The secret formula: equalize all outcomes in your mind BEFORE acting. When success and failure weigh the same to you, you act with pure focus instead of anxiety. This is the state elite performers describe as flow — total engagement without attachment to result.", theme: "The Flow State" },
  "2.39": { sanskrit: "एषा तेऽभिहिता साङ्ख्ये बुद्धिर्योगे त्विमां शृणु।\nबुद्ध्या युक्तो यया पार्थ कर्मबन्धं प्रहास्यसि॥", transliteration: "Eṣā te 'bhihitā sāṅkhye buddhir yoge tv imāṁ śṛṇu\nBuddhyā yukto yayā pārtha karma-bandhaṁ prahāsyasi", meaning: "This wisdom has been given to you from the standpoint of knowledge. Now hear it from the standpoint of yoga, by which you will be freed from the bondage of action.", lifeApplication: "Krishna transitions from theory to practice: 'I've explained the WHY — now let me explain the HOW.' Understanding without action is incomplete. Every great insight must be paired with a method. When you learn something new, always ask: 'How do I actually apply this?'", theme: "From Theory to Practice" },
  "2.40": { sanskrit: "नेहाभिक्रमनाशोऽस्ति प्रत्यवायो न विद्यते।\nस्वल्पमप्यस्य धर्मस्य त्रायते महतो भयात्॥", transliteration: "Nehābhikrama-nāśo 'sti pratyavāyo na vidyate\nSvalpam apy asya dharmasya trāyate mahato bhayāt", meaning: "On this path, no effort is ever lost, and no obstacle can hold you back. Even a little practice of this dharma saves one from great fear.", lifeApplication: "No progress is wasted. Every meditation session, every page studied, every difficult conversation, every hour of practice — even incomplete efforts accumulate. Started a course but didn't finish? The knowledge you gained still counts. This is one of the most encouraging verses in the entire Gita.", theme: "No Effort Is Wasted" },
  "2.41": { sanskrit: "व्यवसायात्मिका बुद्धिरेकेह कुरुनन्दन।\nबहुशाखा ह्यनन्ताश्च बुद्धयोऽव्यवसायिनाम्॥", transliteration: "Vyavasāyātmikā buddhir ekeha kuru-nandana\nBahu-śākhā hy anantāś ca buddhayo 'vyavasāyinām", meaning: "The resolute mind is one-pointed, O Arjuna. The thoughts of the irresolute are many-branched and endless.", lifeApplication: "Focus beats talent. The person with one clear direction outperforms the scattered genius every time. If you're pursuing NLP, pursue it fully. If you're building a product, build it. The mind that chases ten goals catches none. Choose one branch and commit.", theme: "One-Pointed Focus" },
  "2.42": { sanskrit: "यामिमां पुष्पितां वाचं प्रवदन्त्यविपश्चितः।\nवेदवादरताः पार्थ नान्यदस्तीति वादिनः॥", transliteration: "Yām imāṁ puṣpitāṁ vācaṁ pravadanty avipaścitaḥ\nVeda-vāda-ratāḥ pārtha nānyad astīti vādinaḥ", meaning: "Those with limited understanding speak flowery words, attached to the letter of the Vedas, claiming nothing else exists.", lifeApplication: "Beware of people who use impressive vocabulary to disguise shallow thinking. In tech, business, and academia, jargon often substitutes for genuine understanding. True wisdom is simple and clear. If someone can't explain something simply, they may not truly understand it.", theme: "Substance Over Eloquence" },
  "2.43": { sanskrit: "कामात्मानः स्वर्गपरा जन्मकर्मफलप्रदाम्।\nक्रियाविशेषबहुलां भोगैश्वर्यगतिं प्रति॥", transliteration: "Kāmātmānaḥ svarga-parā janma-karma-phala-pradām\nKriyā-viśeṣa-bahulāṁ bhogaiśvarya-gatiṁ prati", meaning: "Full of desires, with heaven as their goal, they prescribe elaborate rituals aimed at pleasure and power, leading to rebirth as the fruit of actions.", lifeApplication: "Chasing external rewards — promotions, possessions, status — through increasingly complex strategies keeps you on a treadmill. The hustle culture of 'do more, get more' is the modern equivalent. Step back and ask: am I building a life, or just accumulating?", theme: "The Treadmill Trap" },
  "2.44": { sanskrit: "भोगैश्वर्यप्रसक्तानां तयापहृतचेतसाम्।\nव्यवसायात्मिका बुद्धिः समाधौ न विधीयते॥", transliteration: "Bhogaiśvarya-prasaktānāṁ tayāpahṛta-cetasām\nVyavasāyātmikā buddhiḥ samādhau na vidhīyate", meaning: "For those deeply attached to pleasure and power, whose minds are carried away by such talk, the resolute determination for meditation does not arise.", lifeApplication: "You can't focus deeply while chasing dopamine. Constant stimulation — social media, shopping, entertainment — fragments the mind so thoroughly that deep concentration becomes impossible. Protecting your attention isn't just productivity advice. It's a spiritual practice.", theme: "Protect Your Attention" },
  "2.45": { sanskrit: "त्रैगुण्यविषया वेदा निस्त्रैगुण्यो भवार्जुन।\nनिर्द्वन्द्वो नित्यसत्त्वस्थो निर्योगक्षेम आत्मवान्॥", transliteration: "Traiguṇya-viṣayā vedā nistraiguṇyo bhavārjuna\nNirdvandvo nitya-sattva-stho niryoga-kṣema ātmavān", meaning: "The Vedas deal with the three modes of nature. Rise above them, O Arjuna. Be free from duality, ever established in purity, beyond gain and security, and established in the self.", lifeApplication: "Go beyond rules and rewards. The most profound growth happens when you stop acting for prizes and start acting from principle. Beyond 'what do I get?' and 'what might I lose?' — there's a state of pure engagement where you act because it's right, and that's enough.", theme: "Beyond Rules & Rewards" },
  "2.46": { sanskrit: "यावानर्थ उदपाने सर्वतः सम्प्लुतोदके।\nतावान्सर्वेषु वेदेषु ब्राह्मणस्य विजानतः॥", transliteration: "Yāvān artha udapāne sarvataḥ samplutodake\nTāvān sarveṣu vedeṣu brāhmaṇasya vijānataḥ", meaning: "As much use as a well has when water floods everywhere — that much use are all the Vedas to an enlightened person.", lifeApplication: "When you truly understand the principle, you don't need the manual anymore. A master coder doesn't consult the documentation for basics. A seasoned leader doesn't need management books for every decision. Internalize the essence, and the rules become unnecessary.", theme: "Beyond the Manual" },
  "2.47": { sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥", transliteration: "Karmaṇy evādhikāras te mā phaleṣu kadācana\nMā karma-phala-hetur bhūr mā te saṅgo 'stv akarmaṇi", meaning: "You have the right to perform your duty, but you are not entitled to the fruits of your actions. Never consider yourself the cause of results, and never be attached to inaction.", lifeApplication: "The most famous verse in the Gita. Focus entirely on the quality of your effort today. Release your grip on outcomes. When you write code, write it with full attention. When you learn, learn completely. The paradox: letting go of results often produces better results.", theme: "Detachment & Action" },
  "2.48": { sanskrit: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥", transliteration: "Yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya\nSiddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate", meaning: "Perform your duty established in yoga, abandoning attachment, remaining the same in success and failure. Such equanimity is called yoga.", lifeApplication: "Yoga isn't a mat practice — it's a state of mind while you work. Code with equanimity. Lead with equanimity. When the deployment succeeds, stay centered. When it fails, stay centered. This evenness of mind IS yoga in daily life.", theme: "Equanimity in Action" },
  "2.49": { sanskrit: "दूरेण ह्यवरं कर्म बुद्धियोगाद्धनञ्जय।\nबुद्धौ शरणमन्विच्छ कृपणाः फलहेतवः॥", transliteration: "Dūreṇa hy avaraṁ karma buddhi-yogād dhanañjaya\nBuddhau śaraṇam anviccha kṛpaṇāḥ phala-hetavaḥ", meaning: "Action with attachment is far inferior to action with wisdom, O Arjuna. Seek refuge in wisdom. Those who work for results are miserable.", lifeApplication: "Working smart beats working hard. But working with inner wisdom — understanding why you're doing what you're doing and being at peace with either outcome — beats both. The most effective people aren't the busiest. They're the most aligned.", theme: "Wisdom Over Hustle" },
  "2.50": { sanskrit: "बुद्धियुक्तो जहातीह उभे सुकृतदुष्कृते।\nतस्माद्योगाय युज्यस्व योगः कर्मसु कौशलम्॥", transliteration: "Buddhi-yukto jahātīha ubhe sukṛta-duṣkṛte\nTasmād yogāya yujyasva yogaḥ karmasu kauśalam", meaning: "The wise person, united with wisdom, casts off both good and bad results in this life. Therefore, strive for yoga — yoga is skill in action.", lifeApplication: "Yoga is skill in action. Not flashy technique — but the art of doing the right thing, the right way, at the right time, without being attached to looking good or being rewarded. Mastery in any field looks exactly like this: effortless, precise, ego-free execution.", theme: "Skill in Action" },
  "2.51": { sanskrit: "कर्मजं बुद्धियुक्ता हि फलं त्यक्त्वा मनीषिणः।\nजन्मबन्धविनिर्मुक्ताः पदं गच्छन्त्यनामयम्॥", transliteration: "Karma-jaṁ buddhi-yuktā hi phalaṁ tyaktvā manīṣiṇaḥ\nJanma-bandha-vinirmuktāḥ padaṁ gacchanty anāmayam", meaning: "The wise, who have united their intellect with wisdom and renounced the fruits of their actions, are freed from the bondage of birth and reach the state beyond all suffering.", lifeApplication: "The ultimate freedom: doing excellent work without needing recognition, approval, or reward. People who reach this state aren't monks on mountains — they're the colleague who ships great work without seeking credit, the parent who serves without keeping score.", theme: "Freedom Through Detachment" },
  "2.52": { sanskrit: "यदा ते मोहकलिलं बुद्धिर्व्यतितरिष्यति।\nतदा गन्तासि निर्वेदं श्रोतव्यस्य श्रुतस्य च॥", transliteration: "Yadā te moha-kalilaṁ buddhir vyatitariṣyati\nTadā gantāsi nirvedaṁ śrotavyasya śrutasya ca", meaning: "When your intellect crosses beyond the dense forest of delusion, you will become indifferent to all that has been heard and all that is yet to be heard.", lifeApplication: "There's a moment in every learning journey where the noise falls away and clarity emerges. You stop collecting information and start applying wisdom. Not more courses, not more books — just deeper understanding of what you already know. That's the breakthrough.", theme: "Beyond Information" },
  "2.53": { sanskrit: "श्रुतिविप्रतिपन्ना ते यदा स्थास्यति निश्चला।\nसमाधावचला बुद्धिस्तदा योगमवाप्स्यसि॥", transliteration: "Śruti-vipratipannā te yadā sthāsyati niścalā\nSamādhāv acalā buddhis tadā yogam avāpsyasi", meaning: "When your intellect, confused by contradictory teachings, becomes firmly established and unwavering in meditation — then you will attain yoga.", lifeApplication: "In the early stages of learning anything, you're bombarded with conflicting advice. Everyone has an opinion. At some point, your own experience and understanding crystallize into a clear, stable perspective. That's when real mastery begins — not from more input, but from inner stability.", theme: "Inner Clarity" },
  "2.54": { sanskrit: "अर्जुन उवाच\nस्थितप्रज्ञस्य का भाषा समाधिस्थस्य केशव।\nस्थितधीः किं प्रभाषेत किमासीत व्रजेत किम्॥", transliteration: "Arjuna uvāca\nSthita-prajñasya kā bhāṣā samādhi-sthasya keśava\nSthita-dhīḥ kiṁ prabhāṣeta kim āsīta vrajeta kim", meaning: "Arjuna said: What are the signs of a person of steady wisdom who is absorbed in meditation? How do they speak, sit, and walk?", lifeApplication: "Arjuna asks the most practical question possible: what does an enlightened person actually look like in daily life? He doesn't want abstract philosophy — he wants a role model. When learning anything, find someone who embodies it, not just someone who talks about it.", theme: "Show Me, Don't Tell Me" },
  "2.55": { sanskrit: "श्रीभगवानुवाच\nप्रजहाति यदा कामान्सर्वान्पार्थ मनोगतान्।\nआत्मन्येवात्मना तुष्टः स्थितप्रज्ञस्तदोच्यते॥", transliteration: "Śrī bhagavān uvāca\nPrajahāti yadā kāmān sarvān pārtha mano-gatān\nĀtmany evātmanā tuṣṭaḥ sthita-prajñas tadocyate", meaning: "The Lord said: When a person completely casts off all desires of the mind and is satisfied in the self by the self alone — then they are called steady in wisdom.", lifeApplication: "Self-sufficiency of happiness. Not needing external validation, entertainment, or possessions to feel content. This doesn't mean joyless isolation — it means your baseline state is peaceful, and external pleasures are bonuses, not necessities.", theme: "Self-Sufficient Happiness" },
  "2.56": { sanskrit: "दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः।\nवीतरागभयक्रोधः स्थितधीर्मुनिरुच्यते॥", transliteration: "Duḥkheṣv anudvigna-manāḥ sukheṣu vigata-spṛhaḥ\nVīta-rāga-bhaya-krodhaḥ sthita-dhīr munir ucyate", meaning: "One whose mind is undisturbed by sorrow, who has no craving for pleasure, and who is free from attachment, fear, and anger — such a person is called a sage of steady wisdom.", lifeApplication: "A practical definition of wisdom: not reactive. Not destabilized by bad news. Not grasping at good news. Not controlled by desire, fear, or anger. This is a spectrum, not a binary — every step toward this steadiness improves your life measurably.", theme: "The Steady Mind" },
  "2.57": { sanskrit: "यः सर्वत्रानभिस्नेहस्तत्तत्प्राप्य शुभाशुभम्।\nनाभिनन्दति न द्वेष्टि तस्य प्रज्ञा प्रतिष्ठिता॥", transliteration: "Yaḥ sarvatrānabhisnehas tat tat prāpya śubhāśubham\nNābhinandati na dveṣṭi tasya prajñā pratiṣṭhitā", meaning: "One who is unattached everywhere, who neither rejoices nor hates when encountering good or evil — their wisdom is firmly established.", lifeApplication: "Not celebrating wins too loudly. Not mourning losses too deeply. This isn't emotional flatness — it's emotional depth. The ocean is calm on the surface because it's deep. Develop enough inner depth that life's ups and downs don't throw you off course.", theme: "Emotional Depth" },
  "2.58": { sanskrit: "यदा संहरते चायं कूर्मोऽङ्गानीव सर्वशः।\nइन्द्रियाणीन्द्रियार्थेभ्यस्तस्य प्रज्ञा प्रतिष्ठिता॥", transliteration: "Yadā saṁharate cāyaṁ kūrmo 'ṅgānīva sarvaśaḥ\nIndriyāṇīndriyārthebhyas tasya prajñā pratiṣṭhitā", meaning: "When a person withdraws the senses from sense objects, as a tortoise withdraws its limbs — their wisdom is firmly established.", lifeApplication: "The tortoise metaphor is perfect for the modern age. The ability to pull in your senses — close the tabs, put down the phone, step away from the noise — is a superpower. You can engage with the world fully AND withdraw completely when needed. Master both.", theme: "The Tortoise Skill" },
  "2.59": { sanskrit: "विषया विनिवर्तन्ते निराहारस्य देहिनः।\nरसवर्जं रसोऽप्यस्य परं दृष्ट्वा निवर्तते॥", transliteration: "Viṣayā vinivartante nirāhārasya dehinaḥ\nRasa-varjaṁ raso 'py asya paraṁ dṛṣṭvā nivartate", meaning: "The sense objects turn away from the one who abstains, but the taste for them remains. Even this taste ceases upon experiencing the Supreme.", lifeApplication: "Willpower alone doesn't kill cravings — it just suppresses them. Real freedom from distraction comes when you discover something more fulfilling. The person who stops scrolling because they found work they love is freer than the person white-knuckling through a digital detox.", theme: "Replace, Don't Just Resist" },
  "2.60": { sanskrit: "यततो ह्यपि कौन्तेय पुरुषस्य विपश्चितः।\nइन्द्रियाणि प्रमाथीनि हरन्ति प्रसभं मनः॥", transliteration: "Yatato hy api kaunteya puruṣasya vipaścitaḥ\nIndriyāṇi pramāthīni haranti prasabhaṁ manaḥ", meaning: "The turbulent senses can forcibly carry away the mind even of a wise person who is striving for self-control.", lifeApplication: "Even experienced meditators get distracted. Even disciplined people fall off track. The senses are that powerful. Don't be discouraged by setbacks in self-control — even the wisest struggle. The difference is they get back on track faster.", theme: "Everyone Struggles" },
  "2.61": { sanskrit: "तानि सर्वाणि संयम्य युक्त आसीत मत्परः।\nवशे हि यस्येन्द्रियाणि तस्य प्रज्ञा प्रतिष्ठिता॥", transliteration: "Tāni sarvāṇi saṁyamya yukta āsīta mat-paraḥ\nVaśe hi yasyendriyāṇi tasya prajñā pratiṣṭhitā", meaning: "Having restrained all the senses, one should sit focused on Me. For one whose senses are under control, wisdom is firmly established.", lifeApplication: "The antidote to distraction: intentional focus on something higher than your impulses. It could be meditation, deep work, a meaningful goal. When you anchor your attention to a purpose that matters more than the distraction, the distraction loses power.", theme: "Anchor Your Attention" },
  "2.62": { sanskrit: "ध्यायतो विषयान्पुंसः सङ्गस्तेषूपजायते।\nसङ्गात्सञ्जायते कामः कामात्क्रोधोऽभिजायते॥", transliteration: "Dhyāyato viṣayān puṁsaḥ saṅgas teṣūpajāyate\nSaṅgāt sañjāyate kāmaḥ kāmāt krodho 'bhijāyate", meaning: "Thinking about objects creates attachment. From attachment, desire. From unfulfilled desire, anger.", lifeApplication: "The Gita maps the psychology of distraction: dwelling → attachment → desire → anger. Notice this chain in your own life: endless scrolling leads to comparison, comparison to wanting, wanting to frustration. The intervention point is at the very beginning — what you choose to dwell on.", theme: "Mind & Desire" },
  "2.63": { sanskrit: "क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः।\nस्मृतिभ्रंशाद्बुद्धिनाशो बुद्धिनाशात्प्रणश्यति॥", transliteration: "Krodhād bhavati sammohaḥ sammohāt smṛti-vibhramaḥ\nSmṛti-bhraṁśād buddhi-nāśo buddhi-nāśāt praṇaśyati", meaning: "From anger comes delusion, from delusion loss of memory, from loss of memory destruction of intelligence, and from that one perishes.", lifeApplication: "The downward spiral continues: anger → confusion → forgetting your values → losing judgment → total collapse. You've seen this play out — someone makes one angry decision, then another to cover it, then forgets what they originally stood for. Break the chain early. Once anger takes hold, everything downstream degrades.", theme: "The Downward Spiral" },
  "2.64": { sanskrit: "रागद्वेषवियुक्तैस्तु विषयानिन्द्रियैश्चरन्।\nआत्मवश्यैर्विधेयात्मा प्रसादमधिगच्छति॥", transliteration: "Rāga-dveṣa-viyuktais tu viṣayān indriyaiś caran\nĀtma-vaśyair vidheyātmā prasādam adhigacchati", meaning: "But a self-controlled person, engaging with objects through senses that are free from attraction and aversion, attains serenity.", lifeApplication: "You can use technology without being addicted. You can enjoy food without craving. You can appreciate success without needing it. The key is engaging WITH things while remaining free FROM them. Use the world; don't let it use you.", theme: "Engaged Detachment" },
  "2.65": { sanskrit: "प्रसादे सर्वदुःखानां हानिरस्योपजायते।\nप्रसन्नचेतसो ह्याशु बुद्धिः पर्यवतिष्ठते॥", transliteration: "Prasāde sarva-duḥkhānāṁ hānir asyopajāyate\nPrasanna-cetaso hy āśu buddhiḥ paryavatiṣṭhate", meaning: "In that serenity, all sorrows are destroyed. The intellect of the serene person quickly becomes firmly established.", lifeApplication: "Inner peace isn't a luxury — it's a prerequisite for clear thinking. When your mind is calm, decisions improve, creativity flows, relationships heal. Serenity isn't the reward at the end. It's the foundation you need at the beginning.", theme: "Peace as Foundation" },
  "2.66": { sanskrit: "नास्ति बुद्धिरयुक्तस्य न चायुक्तस्य भावना।\nन चाभावयतः शान्तिरशान्तस्य कुतः सुखम्॥", transliteration: "Nāsti buddhir ayuktasya na cāyuktasya bhāvanā\nNa cābhāvayataḥ śāntir aśāntasya kutaḥ sukham", meaning: "There is no wisdom for the uncontrolled, no meditation for the unsteady, no peace for the unmeditative — and without peace, how can there be happiness?", lifeApplication: "A chain of prerequisites: self-control → focus → peace → happiness. You can't skip steps. Buying things won't bring happiness if you lack peace. You won't find peace without the ability to focus. You can't focus without some degree of self-discipline. Start at the beginning.", theme: "The Happiness Chain" },
  "2.67": { sanskrit: "इन्द्रियाणां हि चरतां यन्मनोऽनुविधीयते।\nतदस्य हरति प्रज्ञां वायुर्नावमिवाम्भसि॥", transliteration: "Indriyāṇāṁ hi caratāṁ yan mano 'nuvidhīyate\nTad asya harati prajñāṁ vāyur nāvam ivāmbhasi", meaning: "When the mind follows the wandering senses, it carries away one's wisdom, as wind carries a boat on water.", lifeApplication: "Your attention is a boat. Your senses are the wind. Without an anchor, you'll be blown wherever the latest notification, craving, or emotion takes you. The anchor is intentional focus — a practice, a purpose, a commitment that keeps you on course.", theme: "Anchor Your Mind" },
  "2.68": { sanskrit: "तस्माद्यस्य महाबाहो निगृहीतानि सर्वशः।\nइन्द्रियाणीन्द्रियार्थेभ्यस्तस्य प्रज्ञा प्रतिष्ठिता॥", transliteration: "Tasmād yasya mahā-bāho nigṛhītāni sarvaśaḥ\nIndriyāṇīndriyārthebhyas tasya prajñā pratiṣṭhitā", meaning: "Therefore, O mighty-armed, one whose senses are completely restrained from their objects — their wisdom is firmly established.", lifeApplication: "This is the conclusion: mastery over your senses = stable wisdom. Not suppression — mastery. The person who can use their phone without checking it every 5 minutes, who can eat without overeating, who can work without obsessing — they've achieved something rare and powerful.", theme: "Sensory Mastery" },
  "2.69": { sanskrit: "या निशा सर्वभूतानां तस्यां जागर्ति संयमी।\nयस्यां जाग्रति भूतानि सा निशा पश्यतो मुनेः॥", transliteration: "Yā niśā sarva-bhūtānāṁ tasyāṁ jāgarti saṁyamī\nYasyāṁ jāgrati bhūtāni sā niśā paśyato muneḥ", meaning: "What is night for all beings is waking for the self-controlled. What is waking for all beings is night for the seeing sage.", lifeApplication: "The wise person operates on a different frequency. While everyone chases trends, they study fundamentals. While everyone panics at a market crash, they see opportunity. While everyone celebrates surface wins, they're concerned with depth. Being out of step with the crowd is often a sign you're on the right track.", theme: "Different Wavelength" },
  "2.70": { sanskrit: "आपूर्यमाणमचलप्रतिष्ठं\nसमुद्रमापः प्रविशन्ति यद्वत्।\nतद्वत्कामा यं प्रविशन्ति सर्वे\nस शान्तिमाप्नोति न कामकामी॥", transliteration: "Āpūryamāṇam acala-pratiṣṭhaṁ\nSamudram āpaḥ praviśanti yadvat\nTadvat kāmā yaṁ praviśanti sarve\nSa śāntim āpnoti na kāma-kāmī", meaning: "Just as the ocean remains undisturbed though rivers constantly flow into it, so the person into whom all desires flow without causing disturbance attains peace.", lifeApplication: "Be the ocean, not the river. Desires, news, opinions, notifications — they'll keep flowing endlessly. Peace comes not from blocking them but from developing such inner depth that they don't shake you. Build a daily practice that expands your capacity to stay calm amidst noise.", theme: "Inner Peace" },
  "2.71": { sanskrit: "विहाय कामान्यः सर्वान्पुमांश्चरति निःस्पृहः।\nनिर्ममो निरहंकारः स शान्तिमधिगच्छति॥", transliteration: "Vihāya kāmān yaḥ sarvān pumāṁś carati niḥspṛhaḥ\nNirmamo nirahaṅkāraḥ sa śāntim adhigacchati", meaning: "A person who has given up all desires, who lives free from longing, free from the sense of 'mine' and ego — attains peace.", lifeApplication: "The formula for peace: release wanting, release ownership, release ego. You don't need to become a monk. Just practice small surrenders daily. Let someone else have the credit. Don't cling to your idea being chosen. Release the need to be right. Each small release builds toward profound freedom.", theme: "Small Surrenders" },
  "2.72": { sanskrit: "एषा ब्राह्मी स्थितिः पार्थ नैनां प्राप्य विमुह्यति।\nस्थित्वास्यामन्तकालेऽपि ब्रह्मनिर्वाणमृच्छति॥", transliteration: "Eṣā brāhmī sthitiḥ pārtha naināṁ prāpya vimuhyati\nSthitvāsyām anta-kāle 'pi brahma-nirvāṇam ṛcchati", meaning: "This is the state of divine consciousness, O Arjuna. Having attained it, one is never deluded again. Being established in it even at the time of death, one attains liberation.", lifeApplication: "The chapter ends with a promise: this state of equanimity, once truly attained, never leaves you. It's not a mood that fades — it's a transformation that endures. And unlike most achievements, it's never too late to begin. Even one step toward this clarity changes everything.", theme: "Lasting Transformation" }
};

// Build ordered verse list
const ORDERED_VERSES = [];
CHAPTERS.forEach(ch => {
  Object.entries(VERSE_DB)
    .filter(([key]) => parseInt(key.split(".")[0]) === ch.num)
    .sort((a, b) => parseInt(a[0].split(".")[1]) - parseInt(b[0].split(".")[1]))
    .forEach(([key, data]) => {
      ORDERED_VERSES.push({ key, chapter: ch.num, verse: parseInt(key.split(".")[1]), ...data });
    });
});

// Helper: get chapter's verses from ordered list
const getChapterVerses = (chNum) => ORDERED_VERSES.map((v, i) => ({ ...v, gi: i })).filter(v => v.chapter === chNum);

// ─── SVG Icons ──────────────────────────────────────────────────────────────
const OmIcon = ({ size = 32 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M30 65 C30 45, 50 40, 50 55 C50 65, 35 70, 30 65Z" />
    <path d="M50 55 C55 40, 75 38, 72 55 C70 68, 50 70, 45 75" />
    <path d="M72 55 C78 45, 80 35, 65 28 C55 23, 45 30, 48 38" />
    <path d="M65 28 C70 22, 72 18, 68 15" />
    <circle cx="58" cy="20" r="2.5" fill="currentColor" stroke="none" />
  </svg>
);

const I = {
  left: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>,
  right: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>,
  down: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6"/></svg>,
  bookmark: (f) => <svg width="20" height="20" viewBox="0 0 24 24" fill={f?"currentColor":"none"} stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  share: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  speaker: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>{p?<><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></>:<path d="M15 9l4 4m0-4l-4 4" opacity="0.5"/>}</svg>,
  check: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>,
  home: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  map: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  saved: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
};

// ─── Main App ───────────────────────────────────────────────────────────────
export default function Shloka() {
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [view, setView] = useState("home");
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [readVerses, setReadVerses] = useState([]);
  const [speaking, setSpeaking] = useState(false);
  const [expandedSection, setExpandedSection] = useState("m"); // default open meaning
  const [fadeClass, setFadeClass] = useState("sh-in");
  const [showDropdown, setShowDropdown] = useState(false);
  const [chapterTransition, setChapterTransition] = useState(null);

  const verse = ORDERED_VERSES[currentIdx];
  const isBookmarked = bookmarks.includes(verse?.key);
  const currentChapter = CHAPTERS.find(c => c.num === verse?.chapter);

  // Mark as read
  useEffect(() => {
    if (verse && !readVerses.includes(verse.key)) {
      setReadVerses(prev => [...prev, verse.key]);
    }
  }, [currentIdx]);

  // Navigate with fade
  const navigateTo = useCallback((idx) => {
    if (idx === currentIdx) return;
    const prevChapter = ORDERED_VERSES[currentIdx]?.chapter;
    const nextChapter = ORDERED_VERSES[idx]?.chapter;

    setFadeClass("sh-out");
    setTimeout(() => {
      // Show chapter transition if chapter changed
      if (prevChapter !== nextChapter && nextChapter) {
        const ch = CHAPTERS.find(c => c.num === nextChapter);
        setChapterTransition(ch);
        setCurrentIdx(idx);
        setTimeout(() => {
          setChapterTransition(null);
          setExpandedSection("m");
          setFadeClass("sh-in");
        }, 2000);
      } else {
        setCurrentIdx(idx);
        setExpandedSection("m");
        setFadeClass("sh-in");
      }
    }, 200);
  }, [currentIdx]);

  const goNext = () => { if (currentIdx < ORDERED_VERSES.length - 1) navigateTo(currentIdx + 1); };
  const goPrev = () => { if (currentIdx > 0) navigateTo(currentIdx - 1); };

  const toggleBookmark = () => {
    setBookmarks(prev => prev.includes(verse.key) ? prev.filter(k => k !== verse.key) : [...prev, verse.key]);
  };

  const speakVerse = () => {
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    const text = `Chapter ${verse.chapter}, Verse ${verse.verse}. ${verse.transliteration}. Meaning: ${verse.meaning}. Life application: ${verse.lifeApplication}`;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85; u.lang = "en-IN"; u.onend = () => setSpeaking(false);
    setSpeaking(true); window.speechSynthesis.speak(u);
  };

  const shareVerse = () => {
    const text = `Bhagavad Gita ${verse.chapter}.${verse.verse}\n\n"${verse.meaning}"\n\n${verse.lifeApplication}\n\n— Shloka`;
    if (navigator.share) navigator.share({ title: `Gita ${verse.chapter}.${verse.verse}`, text });
    else navigator.clipboard?.writeText(text);
  };

  // ─── Welcome Screen ──────────────────────────────────────────────────────
  if (!started) {
    return (
      <div style={S.app}>
        <style>{CSS}</style>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "40px 32px", textAlign: "center" }}>
          <div style={{ color: "#A0845C", marginBottom: 24, opacity: 0.6 }}><OmIcon size={56} /></div>
          <h1 style={{ fontSize: 40, fontWeight: 600, color: "#5C3D2E", letterSpacing: "0.08em", margin: "0 0 8px" }}>Shloka</h1>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#A0845C", letterSpacing: "0.06em", fontWeight: 500, margin: "0 0 32px" }}>
            Daily Wisdom from the Bhagavad Gita
          </p>
          <div style={{ width: 48, height: 1, background: "linear-gradient(90deg, transparent, #C4A97D, transparent)", margin: "0 auto 32px" }} />
          <p style={{ fontSize: 18, lineHeight: 1.7, color: "#5C3D2E", maxWidth: 340, margin: "0 0 12px" }}>
            Begin a journey through the Bhagavad Gita — one verse at a time.
          </p>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.6, color: "#8B7355", maxWidth: 320, margin: "0 0 40px" }}>
            Each day, receive a verse with its meaning and how to apply it in your daily life. Go in order or explore freely — the journey is yours.
          </p>
          <button className="sh-start" style={S.startBtn} onClick={() => setStarted(true)}>
            Begin Your Journey
          </button>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#B8A080", marginTop: 16 }}>
            700 verses · 18 chapters · Timeless wisdom
          </p>
        </div>
      </div>
    );
  }

  // ─── Chapter Transition Overlay ──────────────────────────────────────────
  if (chapterTransition) {
    return (
      <div style={S.app}>
        <style>{CSS}</style>
        <div className="sh-chapter-enter" style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", minHeight: "100vh", padding: "40px 32px", textAlign: "center",
        }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#A0845C", marginBottom: 12 }}>
            Chapter {chapterTransition.num}
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 600, color: "#5C3D2E", margin: "0 0 8px" }}>
            {chapterTransition.subtitle}
          </h2>
          <p style={{ fontSize: 15, fontStyle: "italic", color: "#8B7355", margin: "0 0 20px" }}>
            {chapterTransition.name}
          </p>
          <div style={{ width: 48, height: 1, background: "linear-gradient(90deg, transparent, #C4A97D, transparent)", margin: "0 auto 20px" }} />
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.6, color: "#8B7355", maxWidth: 320 }}>
            {chapterTransition.description}
          </p>
        </div>
      </div>
    );
  }

  // ─── Journey View ──────────────────────────────────────────────────────
  if (view === "journey") {
    return (
      <div style={S.app}>
        <style>{CSS}</style>
        <div style={S.header}>
          <div style={S.logoGroup} onClick={() => setView("home")}>
            <span style={{ color: "#A0845C" }}><OmIcon size={24} /></span>
            <span style={{ ...S.logoText, fontSize: 22 }}>Shloka</span>
          </div>
        </div>
        <div style={{ padding: "4px 24px 12px" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#5C3D2E", margin: 0 }}>Your Journey</h2>
          <p style={S.sub}>{readVerses.length} verses read · {ORDERED_VERSES.length} available</p>
          <div style={S.barOuter}>
            <div style={{ ...S.barInner, width: `${(readVerses.length / ORDERED_VERSES.length) * 100}%` }} />
          </div>
        </div>
        <div style={{ padding: "4px 20px 100px" }}>
          {CHAPTERS.map(ch => {
            const cvs = getChapterVerses(ch.num);
            const readCount = cvs.filter(v => readVerses.includes(v.key)).length;
            const hasContent = cvs.length > 0;
            return (
              <div key={ch.num} className="sh-card" style={{ ...S.card, opacity: hasContent ? 1 : 0.45, cursor: hasContent ? "pointer" : "default" }}
                onClick={() => { if (hasContent) { setSelectedChapter(ch.num); setView("chapter"); } }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={S.label}>Chapter {ch.num} · {ch.totalVerses} verses</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "#5C3D2E", marginTop: 2 }}>{ch.subtitle}</div>
                    <div style={{ fontSize: 13, fontStyle: "italic", color: "#8B7355", marginTop: 1 }}>{ch.name}</div>
                  </div>
                  {hasContent && (
                    <div style={{ ...S.badge, background: readCount === cvs.length && readCount > 0 ? "rgba(120,160,92,0.15)" : "rgba(160,132,92,0.1)", color: readCount === cvs.length && readCount > 0 ? "#6B8F50" : "#A0845C" }}>
                      {readCount}/{cvs.length}
                    </div>
                  )}
                </div>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#8B7355", lineHeight: 1.5, margin: "8px 0 0" }}>{ch.description}</p>
                {hasContent && readCount > 0 && (
                  <div style={{ ...S.barOuter, marginTop: 10, height: 3 }}>
                    <div style={{ ...S.barInner, width: `${(readCount / cvs.length) * 100}%` }} />
                  </div>
                )}
                {!hasContent && <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#B8A080", fontStyle: "italic", margin: "8px 0 0" }}>Coming soon</p>}
              </div>
            );
          })}
        </div>
        <Nav view={view} setView={setView} />
      </div>
    );
  }

  // ─── Saved View ────────────────────────────────────────────────────────
  if (view === "saved") {
    const savedVerses = ORDERED_VERSES.filter(v => bookmarks.includes(v.key)).map((v, _, arr) => ({ ...v, gi: ORDERED_VERSES.indexOf(v) }));
    return (
      <div style={S.app}>
        <style>{CSS}</style>
        <div style={S.header}>
          <div style={S.logoGroup} onClick={() => setView("home")}>
            <span style={{ color: "#A0845C" }}><OmIcon size={24} /></span>
            <span style={{ ...S.logoText, fontSize: 22 }}>Shloka</span>
          </div>
        </div>
        <div style={{ padding: "4px 24px 12px" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#5C3D2E", margin: 0 }}>Saved Verses</h2>
          <p style={S.sub}>{savedVerses.length} verse{savedVerses.length !== 1 ? "s" : ""} saved</p>
        </div>
        {savedVerses.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 32px", color: "#A0845C" }}>
            <p style={{ fontSize: 17, fontWeight: 500, marginBottom: 6 }}>No saved verses yet</p>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#B8A080" }}>Tap the save button on any verse to bookmark it here</p>
          </div>
        ) : (
          <div style={{ padding: "4px 20px 100px" }}>
            {savedVerses.map(v => (
              <div key={v.key} className="sh-card" style={{ ...S.card, cursor: "pointer" }}
                onClick={() => { setCurrentIdx(v.gi); setView("home"); }}>
                <div style={S.label}>Chapter {v.chapter} · Verse {v.verse}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#5C3D2E", marginTop: 2 }}>{v.theme}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#8B7355", marginTop: 4, lineHeight: 1.4 }}>
                  {v.meaning.slice(0, 100)}…
                </div>
              </div>
            ))}
          </div>
        )}
        <Nav view={view} setView={setView} />
      </div>
    );
  }

  // ─── Chapter Detail ────────────────────────────────────────────────────
  if (view === "chapter" && selectedChapter) {
    const ch = CHAPTERS.find(c => c.num === selectedChapter);
    const cvs = getChapterVerses(selectedChapter);
    return (
      <div style={S.app}>
        <style>{CSS}</style>
        <div style={S.header}>
          <button style={S.navBtn} onClick={() => setView("journey")}>
            <span style={S.backText}>← Chapters</span>
          </button>
        </div>
        <div style={{ padding: "0 24px 8px" }}>
          <div style={S.label}>Chapter {ch.num} · {ch.totalVerses} verses total · {cvs.length} available</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#5C3D2E", margin: "4px 0 2px" }}>{ch.subtitle}</h2>
          <div style={{ fontSize: 14, fontStyle: "italic", color: "#8B7355" }}>{ch.name}</div>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#8B7355", lineHeight: 1.5, margin: "8px 0 0" }}>{ch.description}</p>
        </div>
        <div style={{ padding: "8px 20px 100px" }}>
          {cvs.map(v => {
            const isRead = readVerses.includes(v.key);
            const isCurr = v.gi === currentIdx;
            return (
              <div key={v.key} className="sh-card" style={{
                ...S.card, cursor: "pointer",
                borderColor: isCurr ? "rgba(160,132,92,0.4)" : "rgba(196,169,125,0.15)",
                background: isCurr ? "rgba(160,132,92,0.08)" : "rgba(255,255,255,0.55)",
              }} onClick={() => { setCurrentIdx(v.gi); setView("home"); setExpandedSection("m"); }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                    background: isRead ? "rgba(160,132,92,0.15)" : "rgba(196,169,125,0.08)",
                    color: isRead ? "#A0845C" : "#C4A97D",
                    fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans',sans-serif",
                  }}>
                    {isRead ? I.check : v.verse}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#5C3D2E" }}>
                      Verse {v.verse}
                      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#A0845C", background: "rgba(160,132,92,0.1)", padding: "2px 8px", borderRadius: 10, marginLeft: 8 }}>{v.theme}</span>
                    </div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#8B7355", marginTop: 2, lineHeight: 1.4 }}>
                      {v.meaning.slice(0, 90)}…
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <Nav view="journey" setView={setView} />
      </div>
    );
  }

  // ─── Home View ─────────────────────────────────────────────────────────
  if (!verse) return <div style={S.app}><style>{CSS}</style><p style={{ padding: 40, textAlign: "center" }}>Loading…</p></div>;

  const chVerses = getChapterVerses(verse.chapter);
  const posInChapter = chVerses.findIndex(v => v.key === verse.key) + 1;
  const isLast = currentIdx >= ORDERED_VERSES.length - 1;

  return (
    <div style={S.app} onClick={() => showDropdown && setShowDropdown(false)}>
      <style>{CSS}</style>

      {/* Header */}
      <div style={S.header}>
        <div style={S.logoGroup}>
          <span style={{ color: "#A0845C" }}><OmIcon size={24} /></span>
          <span style={{ ...S.logoText, fontSize: 22 }}>Shloka</span>
        </div>
        <div style={S.badge}>Verse {currentIdx + 1} of {ORDERED_VERSES.length}</div>
      </div>

      {/* Chapter Selector */}
      <div style={{ padding: "0 24px", position: "relative" }}>
        <button className="sh-select" style={S.select} onClick={(e) => { e.stopPropagation(); setShowDropdown(!showDropdown); }}>
          <span>Ch. {verse.chapter}: {currentChapter?.subtitle}</span>
          <span style={{ transform: showDropdown ? "rotate(180deg)" : "none", transition: "transform 0.2s", display: "flex" }}>{I.down}</span>
        </button>
        {showDropdown && (
          <>
            <div style={{ position: "fixed", inset: 0, zIndex: 90 }} onClick={() => setShowDropdown(false)} />
            <div style={S.dropdown}>
              {CHAPTERS.map(ch => {
                const cvs = getChapterVerses(ch.num);
                if (cvs.length === 0) return (
                  <div key={ch.num} style={{ ...S.ddItem, opacity: 0.4, cursor: "default" }}>
                    <span>Ch. {ch.num}: {ch.subtitle}</span>
                    <span style={{ fontSize: 11, color: "#C4A97D" }}>Coming soon</span>
                  </div>
                );
                return (
                  <div key={ch.num} className="sh-dd" style={{
                    ...S.ddItem,
                    background: ch.num === verse.chapter ? "rgba(160,132,92,0.08)" : "transparent",
                  }} onClick={() => { navigateTo(cvs[0].gi); setShowDropdown(false); }}>
                    <span style={{ fontWeight: ch.num === verse.chapter ? 600 : 400 }}>
                      Ch. {ch.num}: {ch.subtitle}
                    </span>
                    <span style={{ fontSize: 11, color: "#B8A080" }}>{cvs.length} verses</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Verse Nav */}
      <div style={S.verseNav}>
        <button className="sh-arr" style={{ ...S.arr, opacity: currentIdx === 0 ? 0.25 : 1 }} onClick={goPrev} disabled={currentIdx === 0}>{I.left}</button>
        <div style={{ textAlign: "center" }}>
          <div style={S.ref}>CHAPTER {verse.chapter} · VERSE {verse.verse}</div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#B8A080", marginTop: 2 }}>
            {posInChapter} of {chVerses.length} in this chapter
          </div>
        </div>
        <button className="sh-arr" style={{ ...S.arr, opacity: isLast ? 0.25 : 1 }} onClick={goNext} disabled={isLast}>{I.right}</button>
      </div>

      {/* Content */}
      <div className={fadeClass}>
        <div style={{ textAlign: "center" }}>
          <span style={S.tag}>{verse.theme}</span>
        </div>

        <div style={{ padding: "20px 24px 0" }}>
          <p style={S.sanskrit}>{verse.sanskrit}</p>
        </div>

        <p style={S.translit}>{verse.transliteration}</p>
        <div style={S.divider} />

        {/* Meaning — tap to expand hint */}
        <div className="sh-sec" style={S.sec}>
          <div style={S.secHead} onClick={() => setExpandedSection(s => s === "m" ? null : "m")}>
            <span style={S.secLabel}>Meaning</span>
            <span style={{ ...S.secArr, transform: expandedSection === "m" ? "rotate(180deg)" : "none" }}>▾</span>
          </div>
          <div style={{ padding: "0 20px 18px", fontSize: expandedSection === "m" ? 17 : 15, lineHeight: 1.75, color: expandedSection === "m" ? "#4A3728" : "#8B7355", transition: "all 0.3s" }}>
            {expandedSection === "m" ? verse.meaning : (verse.meaning.length > 100 ? verse.meaning.slice(0, 100) + "…" : verse.meaning)}
          </div>
        </div>

        {/* Life Application */}
        <div className="sh-sec" style={S.sec}>
          <div style={S.secHead} onClick={() => setExpandedSection(s => s === "l" ? null : "l")}>
            <span style={S.secLabel}>Apply to Your Life</span>
            <span style={{ ...S.secArr, transform: expandedSection === "l" ? "rotate(180deg)" : "none" }}>▾</span>
          </div>
          <div style={{ padding: "0 20px 18px", fontSize: expandedSection === "l" ? 17 : 15, lineHeight: 1.75, color: expandedSection === "l" ? "#4A3728" : "#8B7355", transition: "all 0.3s" }}>
            {expandedSection === "l" ? verse.lifeApplication : (verse.lifeApplication.length > 100 ? verse.lifeApplication.slice(0, 100) + "…" : verse.lifeApplication)}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, padding: "8px 24px 12px" }}>
          <button className="sh-act" style={S.act} onClick={speakVerse}>{I.speaker(speaking)}<span>{speaking ? "Stop" : "Listen"}</span></button>
          <button className="sh-act" style={{ ...S.act, color: isBookmarked ? "#A0845C" : "#8B7355", background: isBookmarked ? "rgba(160,132,92,0.12)" : "rgba(255,255,255,0.6)" }} onClick={toggleBookmark}>{I.bookmark(isBookmarked)}<span>{isBookmarked ? "Saved" : "Save"}</span></button>
          <button className="sh-act" style={S.act} onClick={shareVerse}>{I.share}<span>Share</span></button>
        </div>

        {/* Continue / Complete */}
        <div style={{ padding: "0 20px 16px" }}>
          {isLast ? (
            <div style={{ textAlign: "center", padding: "16px 20px", background: "rgba(160,132,92,0.06)", borderRadius: 14, border: "1px solid rgba(196,169,125,0.15)" }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: "#5C3D2E", margin: "0 0 4px" }}>You've reached the last available verse</p>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#8B7355", margin: 0 }}>More verses are being added. Explore the Journey tab to revisit chapters.</p>
            </div>
          ) : (
            <button className="sh-cta" style={S.cta} onClick={goNext}>
              Continue Journey →
            </button>
          )}
        </div>

        {/* Footer */}
        <div style={S.footer}>
          Translations from Gita Press Gorakhpur & Swami Sivananda
        </div>
      </div>

      <Nav view={view} setView={setView} />
    </div>
  );
}

// ─── Bottom Nav ─────────────────────────────────────────────────────────────
function Nav({ view, setView }) {
  const items = [
    { key: "home", icon: I.home, label: "Today" },
    { key: "journey", icon: I.map, label: "Journey" },
    { key: "saved", icon: I.saved, label: "Saved" },
  ];
  return (
    <div style={S.nav}>
      {items.map(it => (
        <button key={it.key} style={{ ...S.navItem, color: view === it.key ? "#A0845C" : "#B8A080" }} onClick={() => setView(it.key)}>
          {it.icon}
          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: "0.06em" }}>{it.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Styles ─────────────────────────────────────────────────────────────────
const S = {
  app: { fontFamily: "'Cormorant Garamond','Georgia',serif", background: "linear-gradient(180deg,#FDF8F0 0%,#F5EDE0 50%,#FDF8F0 100%)", minHeight: "100vh", color: "#3D2E1E", maxWidth: 480, margin: "0 auto", position: "relative", paddingBottom: 80 },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px 8px" },
  logoGroup: { display: "flex", alignItems: "center", gap: 8, cursor: "pointer" },
  logoText: { fontSize: 26, fontWeight: 600, letterSpacing: "0.06em", color: "#5C3D2E" },
  navBtn: { background: "none", border: "none", color: "#8B7355", cursor: "pointer", padding: 8, borderRadius: 8, display: "flex", alignItems: "center" },
  backText: { fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500 },
  badge: { fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600, color: "#A0845C", background: "rgba(160,132,92,0.1)", padding: "5px 12px", borderRadius: 20, letterSpacing: "0.04em" },
  label: { fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#A0845C" },
  sub: { fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#A0845C", marginTop: 4 },
  barOuter: { height: 4, background: "rgba(196,169,125,0.15)", borderRadius: 4, marginTop: 10, overflow: "hidden" },
  barInner: { height: "100%", background: "linear-gradient(90deg,#C4A97D,#A0845C)", borderRadius: 4, transition: "width 0.5s ease" },
  card: { background: "rgba(255,255,255,0.55)", borderRadius: 14, border: "1px solid rgba(196,169,125,0.15)", padding: "16px 18px", marginBottom: 8, transition: "all 0.2s" },
  select: { width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.5)", border: "1px solid rgba(196,169,125,0.2)", borderRadius: 12, padding: "10px 16px", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, color: "#5C3D2E", transition: "all 0.2s" },
  dropdown: { position: "absolute", top: "100%", left: 24, right: 24, zIndex: 100, background: "#FDF8F0", border: "1px solid rgba(196,169,125,0.25)", borderRadius: 14, boxShadow: "0 12px 40px rgba(92,61,46,0.12)", maxHeight: 350, overflowY: "auto", marginTop: 4 },
  ddItem: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 16px", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#5C3D2E", borderBottom: "1px solid rgba(196,169,125,0.08)", transition: "background 0.15s" },
  verseNav: { display: "flex", alignItems: "center", justifyContent: "center", gap: 20, padding: "12px 24px 4px" },
  arr: { background: "none", border: "none", color: "#8B7355", cursor: "pointer", padding: 8, borderRadius: "50%", display: "flex", alignItems: "center", transition: "all 0.2s" },
  ref: { fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#A0845C", letterSpacing: "0.08em", fontWeight: 600 },
  tag: { display: "inline-block", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#A0845C", background: "rgba(160,132,92,0.1)", padding: "5px 14px", borderRadius: 20, marginTop: 12 },
  sanskrit: { fontSize: 21, lineHeight: 1.8, color: "#5C3D2E", fontWeight: 500, textAlign: "center", whiteSpace: "pre-line", fontFamily: "'Noto Sans Devanagari',serif", margin: 0 },
  translit: { fontSize: 14, fontStyle: "italic", color: "#8B7355", textAlign: "center", padding: "12px 24px 0", lineHeight: 1.7, whiteSpace: "pre-line" },
  divider: { width: 48, height: 1, background: "linear-gradient(90deg,transparent,#C4A97D,transparent)", margin: "22px auto" },
  sec: { margin: "0 20px 10px", background: "rgba(255,255,255,0.55)", borderRadius: 14, border: "1px solid rgba(196,169,125,0.2)", overflow: "hidden", transition: "all 0.3s" },
  secHead: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", cursor: "pointer", userSelect: "none" },
  secLabel: { fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#A0845C" },
  secArr: { color: "#A0845C", transition: "transform 0.3s", fontSize: 14 },
  act: { display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.6)", border: "1px solid rgba(196,169,125,0.25)", borderRadius: 12, padding: "10px 14px", color: "#8B7355", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 500, transition: "all 0.2s" },
  cta: { width: "100%", padding: "14px 20px", background: "linear-gradient(135deg,#A0845C 0%,#8B7355 100%)", color: "#FDF8F0", border: "none", borderRadius: 14, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: "0.04em", transition: "all 0.2s" },
  footer: { textAlign: "center", padding: "16px 24px 32px", fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#B8A080", letterSpacing: "0.04em" },
  nav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, display: "flex", justifyContent: "center", gap: 40, background: "rgba(253,248,240,0.95)", backdropFilter: "blur(12px)", borderTop: "1px solid rgba(196,169,125,0.15)", padding: "10px 0 14px", zIndex: 50 },
  navItem: { background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 16px" },
  startBtn: { padding: "16px 40px", background: "linear-gradient(135deg,#A0845C 0%,#8B7355 100%)", color: "#FDF8F0", border: "none", borderRadius: 16, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 600, letterSpacing: "0.04em", transition: "all 0.2s" },
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Noto+Sans+Devanagari:wght@400;500;600&display=swap');
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}body{margin:0}
  .sh-in{opacity:1;transform:translateY(0);transition:opacity 0.4s ease,transform 0.4s ease}
  .sh-out{opacity:0;transform:translateY(8px);transition:opacity 0.15s ease,transform 0.15s ease}
  .sh-act:hover{background:rgba(255,255,255,0.85)!important}
  .sh-sec:hover{background:rgba(255,255,255,0.7)!important}
  .sh-arr:hover{background:rgba(196,169,125,0.1)}
  .sh-card:hover{background:rgba(255,255,255,0.75)!important;transform:translateY(-1px)}
  .sh-cta:hover{opacity:0.9;transform:translateY(-1px)}
  .sh-select:hover{background:rgba(255,255,255,0.7)!important}
  .sh-dd:hover{background:rgba(160,132,92,0.06)!important}
  .sh-start:hover{opacity:0.9;transform:translateY(-2px)}
  .sh-chapter-enter{animation:shFadeUp 0.6s ease both}
  @keyframes shFadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
`;
