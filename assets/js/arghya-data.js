// Verse text only. Edit wording here.
    const arghyaData = [
      {n:1,hiName:'श्री ऋषभनाथ भगवान्',name:'Shri Rishabhnath Bhagwan',hi:`शुचि निरमल नीरं गंध सुअक्षत, पुष्प चरु ले मन हरषाय।
दीप धूप फल अर्ध्य सु लेकर नाचत ताल मृदंग बजाय॥
श्री आदिनाथ के चरण-कमल पर, बलि-बलि जाऊँ मन-वच-काय।
हे करुणानिधि ! भव-दुःख मेटो, यातैं मैं पूजूँ प्रभु पाय।।`,roman:`Shuchi nirmal neeram gandh su-akshat, pushp charu le man harshāy.
Deep dhoop phal arghya su lekar nāchat tāl mridang bajāy.
Shri Ādināth ke charan-kamal par, bali-bali jāūn man-vach-kāy.
He karunānidhi! bhav-dukh meto, yātain main pūjūn prabhu pāy.`,mantra:'ॐ ह्रीं श्री आदिनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Ādināth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:2,hiName:'श्री अजितनाथ भगवान्',name:'Shri Ajitnath Bhagwan',hi:`जलफल सब सज्जै, बाजत बज्जै, गुनगनरज्जै मनमज्जै।
तुअ पदजुगमज्जे सज्जन जज्जै, ते भव भज्जै निजकज्जै ॥
श्री अजितजिनेशं, नुतनक्रेशं, चक्रधरेशं खग्गेशं ।
मनवाँछितदाता त्रिभुवनत्राता, पूजों ख्याता जग्गेशं ॥`,roman:`Jal-phal sab sajjai, bājat bajjai, gun-gan-rajjai man-majjai.
Tua pad-jug-majjai sajjan jaj-jai, te bhav bhajjai nij-kajjai.
Shri Ajit-Jinesham, nutan-kresham, chakradh-aresham khaggesham.
Man-vānchhit-dātā tribhuvan-trātā, pūjon khyātā jaggesham.`,mantra:'ॐ ह्रीं श्री अजितनाथ जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Ajitnāth Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:3,hiName:'श्री संभवनाथ भगवान्',name:'Shri Sambhavnath Bhagwan',hi:`जल चन्दन तन्दुल पुष्प चरु, दीप धूप फल अर्घ्य कियो ।
तुमको अरपों भव-भगतिधर, जै जै जै शिव-रमणिपियो ॥
संभवजिन के चरन चरचतें, सब आकुलता मिट जावै ।
निज निधि ज्ञान-दरश-सुख-वीरज, निराबाध भविजन पावै ॥`,roman:`Jal chandan tandul pushp charu, deep dhoop phal arghya kiyō.
Tumko arpon bhav-bhagatidhar, jai jai jai Shiv-ramanipiyo.
Sambhavjin ke charan charachaten, sab ākulatā miṭ jāvai.
Nij nidhi gyān-darash-sukh-veeraj, nirābādh bhavijan pāvai.`,mantra:'ॐ ह्रीं श्री संभवनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Sambhavnāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:4,hiName:'श्री अभिनन्दननाथ भगवान्',name:'Shri Abhinandannath Bhagwan',hi:`अष्टद्रव्य संवारि सुन्दर, सुजस गाय रसाल री ।
भचत रच्छत जजों चरन जुग, नवाय सुभाल री ॥
कलुष-ताप निकन्द श्री अभिनन्द अनुपम चन्द है ।
पद-वन्द वृन्द जजे प्रभु भव-दण्ड-फन्द निकन्द है ॥`,roman:`Ashtadravya sanvārī sundar, sujas gāy rasāl rī.
Bhachat rachhat jajon charan jug, navāy subhāl rī.
Kalush-tāp nikand Shri Abhinand anupam chand hai.
Pad-vand vrind jaje prabhu bhav-dand-phand nikand hai.`,mantra:'ॐ ह्रीं श्री अभिनन्दननाथ जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Abhinandanāth Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:5,hiName:'श्री सुमतिनाथ भगवान्',name:'Shri Sumatinath Bhagwan',hi:`जल चन्दन तन्दुल प्रसून चरु, दीप धूप फल सकल मिलाय ।
रचि रचि शिर-नाय समरचों, जै जै जै जै जिनराय ॥
हरिहर वन्दित पाप-निकन्दित, सुमतिनाथ त्रिभुवन के राव ।
तुम पद-पद्म सद्य-शिवदायक, जजत मुदित-मन उदित सुभाव ॥`,roman:`Jal chandan tandul prasoon charu, deep dhoop phal sakal milāy.
Rachi rachi shir-nāy samarachon, jai jai jai jai Jinrāy.
Harihar vandit pāp-nikandit, Sumatināth tribhuvan ke rāv.
Tum pad-padma sadma-shivdāyak, jajat mudit-man udit subhāv.`,mantra:'ॐ ह्रीं श्री सुमतिनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Sumatināth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:6,hiName:'श्री पद्मप्रभु भगवान्',name:'Shri Padmaprabhu Bhagwan',hi:`जल फल आदि मिलाय गुन, भगति भाव उमगाय ।
जजों तुम्हीं शिव-तियवर जिनवर, आवागमन मिटाय ॥
मन-वच-तन त्रय धार देत हौं, जनम जरा मृत जाय ।
जजों भाव सों श्री पद्मनाथ-पद, पूजों भाव लगाय ॥`,roman:`Jal phal ādi milāy gun, bhagati bhāv umagāy.
Jajo tumhīn Shiv-tiyavar Jinvar, āvāgaman miṭāy.
Man-vach-tan tray dhār det haun, janam jarā mrit jāy.
Jajon bhāv son Shri Padmanāth-pad, pūjon bhāv lagāy.`,mantra:'ॐ ह्रीं श्री पद्मप्रभु-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Padmaprabhu-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:7,hiName:'श्री सुपार्श्वनाथ भगवान्',name:'Shri Suparshvanath Bhagwan',hi:`आठों दरब सजि गुन-गाय, नाचत रचत भगति बढ़ाय ।
जय जगबन्धु दयानिधि हो, जय जगबन्धु दयानिधि हो ॥
तुम पद पूजों मन-वच-काय, देव सुपारस शिवपुर-राय ।
जय जगबन्धु दयानिधि हो, जय जगबन्धु दयानिधि हो ॥`,roman:`Āṭhon darab saji gun-gāy, nāchat rachat bhagati baṛhāy.
Jai jagbandhu dayānidhi ho, jai jagbandhu dayānidhi ho.
Tum pad pūjon man-vach-kāy, dev Supāras Shivpur-rāy.
Jai jagbandhu dayānidhi ho, jai jagbandhu dayānidhi ho.`,mantra:'ॐ ह्रीं श्री सुपार्श्वनाथ जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Suparshvanāth Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:8,hiName:'श्री चन्द्रप्रभु भगवान्',name:'Shri Chandraprabhu Bhagwan',hi:`सजि आठों दरब पुनीत, आठों अंग नमों ।
जजों अष्टम जिन मीत, अष्टम अवनि गमों ॥
श्री चन्द्रनाथ दुति चन्द, चरनन चन्द लगे ।
मन-वच-तन जजत अमन्द, आतम-जोति जगै ॥`,roman:`Saji āṭhon darab puneet, āṭhon ang namon.
Jajon ashtam Jin meet, ashtam avani gamon.
Shri Chandranāth duti chand, charanan chand lage.
Man-vach-tan jajat amand, ātam-joti jagai.`,mantra:'ॐ ह्रीं श्री चन्द्रप्रभु-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Chandraprabhu-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:9,hiName:'श्री पुष्पदन्त भगवान्',name:'Shri Pushpadant Bhagwan',hi:`जल फल सकल मिलाय मनोहर मन-वच-तन हुलसाय ।
तुम पद पूजौं प्रीति लगायके, जै जै त्रिभुवन-राय ॥
मेरी अरज सुनो हे, पुष्पदन्त जिनराय ।
भव-सागर से तारो, शरण गही मैं आय ॥`,roman:`Jal phal sakal milāy manohar man-vach-tan hulsāy.
Tum pad pūjaun preeti lāyake, jai jai tribhuvan-rāy.
Meri araj suno he, Pushpadant Jinrāy.
Bhav-sāgar se tāro, sharan gahī main āy.`,mantra:'ॐ ह्रीं श्री पुष्पदन्त-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Pushpadant-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:10,hiName:'श्री शीतलनाथ भगवान्',name:'Shri Sheetalnath Bhagwan',hi:`श्रीफल आदि वसु प्रासुक द्रव्य संजोई ।
नाचे रचे मचे बाजे सब सुख होई ॥
भव-आदि-दोष मल-मर्दन हेतु यजाये ।
चर्चों पदाम्बुज तव शीतलनाथ देवाय ॥`,roman:`Shrīphal ādi vasu prāsuk dravya sanjoyī.
Nāche rache mache bāje sab sukh hoyī.
Bhav-ādi-dosh mal-mardan hetu yayāye.
Charchon padāmbuja tava Sheetalnāth devāya.`,mantra:'ॐ ह्रीं श्री शीतलनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Sheetalnāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:11,hiName:'श्री श्रेयांसनाथ भगवान्',name:'Shri Shreyansnath Bhagwan',hi:`जल-मलय तन्दुल-सुमन-चरु अरु दीप-धूप फल लाय ।
करि अर्घ्य चरचों चरन-जुग प्रभु, मोहि तार उतार ॥
श्रेयांस जिनन्द त्रिभुवन-वन्द, आनन्द-कन्द हैं ।
दुख-दण्ड-फन्द निकन्द, पूरन-चन्द ज्योति अमन्द हैं ॥`,roman:`Jal-malay tandul-suman-charu aru deep-dhoop phal lāy.
Kari arghya charachon charan-jug prabhu, mohi tār utār.
Shreyāns Jinand tribhuvan-vand, ānand-kand hain.
Dukh-dand-phand nikand, pūran-chand jyoti amand hain.`,mantra:'ॐ ह्रीं श्री श्रेयांसनाथ जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Shreyānsnāth Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:12,hiName:'श्री वासुपूज्य भगवान्',name:'Shri Vasupujya Bhagwan',hi:`जल-फल दरब मिलाय गुन, आठों अंग नमाय ।
शिव-पदराज हेत हे श्रीपति! निकट धरों यह लाय ॥
वासुपूज्य तनू पद, वासव सेवत आय ।
बाल-ब्रह्मचारी लखि जिनको, शिव-तिय सन्मुख धाय ॥`,roman:`Jal-phal darab milāy gun, āṭhon ang namāy.
Shiv-padrāj het he Shrīpati! nikat dharon yah lāy.
Vāsupūjya tanū pad, Vāsav sevat āy.
Bāl-brahmachārī lakh jinko, Shiv-tiy sanmukh dhāy.`,mantra:'ॐ ह्रीं श्री वासुपूज्य-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Vāsupūjya-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:13,hiName:'श्री विमलनाथ भगवान्',name:'Shri Vimalnath Bhagwan',hi:`आठों दरब संवार, मन-सुख-दायक पावने ।
जजों अर्घ्य भर थार, विमल विमल शिव-तिय रमन ॥
विमल चरन-कमलेश, विमल करहि मम चित्त को ।
मेटहु सकल कलेश, पाऊँ पद अविकार को ॥`,roman:`Āṭhon darab sanvār, man-sukh-dāyak pāvane.
Jajon arghya bhar thār, Vimal Vimal Shiv-tiy raman.
Vimal charan-kamalesh, vimal karahi mam chitt ko.
Metahu sakal kalesh, pāūn pad avikār ko.`,mantra:'ॐ ह्रीं श्री विमलनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Vimalnāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:14,hiName:'श्री अनन्तनाथ भगवान्',name:'Shri Anantnath Bhagwan',hi:`शुचि नीर चन्दन शालि-शन्दन, सुमन चारु दीप धरो ।
अरु धूप जुत मैं अरघ करि, कर-जोर जुग विनती करों ॥
जग-पूज्य परम-पुनीत मीत, अनन्त सन्त सुहावनो ।
शिव-कान्त-वन्त महन्त ध्यावों, भ्रान्त-तन्त नशावनो ॥`,roman:`Shuchi neer chandan shāli-shandan, suman charu deep dharo.
Aru dhoop jut main aragh kari, kar-jor jug vinatī karon.
Jag-pūjya param-puneet meet, Anant sant suhāvano.
Shiv-kānt-vant mahant dhyāvon, bhrānt-tant nashāvano.`,mantra:'ॐ ह्रीं श्री अनन्तनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Anantnāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:15,hiName:'श्री धर्मनाथ भगवान्',name:'Shri Dharmnath Bhagwan',hi:`आठों दरब साज शुचि चित्त-हर, हर्षि गुन गावत हैं ।
बाजत द्रुम-द्रुम द्रुम मृदंग-गत, नाचत ताल बजावत हैं ॥
परम-धरम-सिमरन धरम-जिन, अशरन शरन तिहारी है ।
पूजौं पाय गुन सुन्दर, नाचौं दै-दै तारी है ॥`,roman:`Āṭhon darab sāj shuchi chitt-har, harshi gun gāvat hain.
Bājat drum-drum drum mridang-gat, nāchat tāl bajāvat hain.
Param-dharam-simaran Dharam-Jin, asharan sharan tihārī hai.
Pūjaun pāy gun sundar, nāchaun dai-dai tārī hai.`,mantra:'ॐ ह्रीं श्री धर्मनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Dharmanāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:16,hiName:'श्री शान्तिनाथ भगवान्',name:'Shri Shantinath Bhagwan',hi:`वसु द्रव्य संवारि, तुम ढिंग धारि आनन्दकारि दृग-प्यारे ।
तुम हो भव-तारि, करुनै धारि मोहि उबारि शरन सम्भारे ॥
श्री शान्ति-जिनेशं, नुत-शक्रेशं, वृष-चक्रेशं चक्रेशम् ।
हनि अरि-चक्रेशं हे गुण-धाम, दयामृतरस मक्रेशम् ॥`,roman:`Vasu dravya sanvāri, tum dhing dhāri ānandkāri drig-pyāre.
Tum ho bhav-tāri, karunai dhāri mohi ubāri sharan sambhāre.
Shri Shānti-Jinesham, nut-Shakresham, vrish-chakresham Chakresham.
Hani ari-chakresham he gun-dhām, dayāmrit-ras makresham.`,mantra:'ॐ ह्रीं श्री शान्तिनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Shāntināth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:17,hiName:'श्री कुन्थुनाथ भगवान्',name:'Shri Kunthunath Bhagwan',hi:`जल चन्दन तन्दुल प्रसून चारु, दीप धूप लेर ।
फल-जुत-जजन करों मन सुख धार, हरो जगत फेर ॥
कुन्थु सुन अरज दास-केरी, नाथ सुनि अरज दास-केरी ।
भव-सिन्धु परय्यो हों नाथ, निकारो बाँह पकरि मेरी ॥`,roman:`Jal chandan tandul prasoon charu, deep dhoop ler.
Phal-jut-jajan karon man sukh dhār, haro jagat pher.
Kunthu sun araj dās-kerī, nāth suni araj dās-kerī.
Bhav-sindhu parayyo hon nāth, nikāro bānh pakar merī.`,mantra:'ॐ ह्रीं श्री कुन्थुनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Kunthunāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:18,hiName:'श्री अरनाथ भगवान्',name:'Shri Arnath Bhagwan',hi:`शुचि स्वच्छ पथीरं, गन्ध-गहीरं, तन्दुल-शीरं पुष्प चारुम् ।
वर दीपं धूपं, आनन्द-रूपं, लै फल भूपं अर्घ्य करुम् ॥
प्रभु दीन-दयालं अरि-कुल-कालं, विरद-विशालं सुकुमालम् ।
हनि मम जंजालं, हे जगपालं, अनगुनमलं वरमालम् ॥`,roman:`Shuchi svachchh pathīram, gandh-gahīram, tandul-shīram pushp chārum.
Var deepam dhoopam, ānand-rūpam, lai phal bhūpam arghya karum.
Prabhu deen-dayālam ari-kul-kālam, virad-vishālam sukumalam.
Hani mam janjālam, he jagpālam, anagunmalam varamālam.`,mantra:'ॐ ह्रीं श्री अरनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Aranāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:19,hiName:'श्री मल्लिनाथ भगवान्',name:'Shri Mallinath Bhagwan',hi:`जल फल अरघ मिलाय गुन पूजों भगति बढ़ाय ।
शिव-पदराज हेत हे श्रीधर, शरण गही मैं आय ॥
राग-द्वेष-मद-मोह हरन को, तुम ही हौ वरवीर ।
तातें शरण गही जगपतिजी, वेग हरो भव-पीर ॥`,roman:`Jal phal aragh milāy gun pūjon bhagati baṛhāy.
Shiv-padrāj het he Shrīdhar, sharan gahī main āy.
Rāg-dvesh-mad-moh haran ko, tum hī hau varvīr.
Tāten sharan gahī jagpatijī, veg haro bhav-peer.`,mantra:'ॐ ह्रीं श्री मल्लिनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Mallināth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:20,hiName:'श्री मुनिसुव्रतनाथ भगवान्',name:'Shri Munisuvratnath Bhagwan',hi:`जल-गंध आदि मिलि आठों, दरब अरघ सजों वर ।
पूजों चरन-रज भगत-जुत, जा तें जगत-सागर तर ॥
शिव-साथ करत सनाथ सुव्रतनाथ मुनि गुन-माल है ।
तासु चरन आनन्द-भरन तारन, तरन विरद विशाल है ॥`,roman:`Jal-gandh ādi mili āṭhon, darab aragh sajon var.
Pūjon charan-raj bhagat-jut, jā ten jagat-sāgar tar.
Shiv-sāth karat sanāth Suvratnāth Muni gun-māl hai.
Tāsu charan ānand-bharan tāran, taran virad vishāl hai.`,mantra:'ॐ ह्रीं श्री मुनिसुव्रतनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Munisuvratnāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:21,hiName:'श्री नमिनाथ भगवान्',name:'Shri Naminath Bhagwan',hi:`जल-फल आदि मिलाय मनोहरम, अरघ धरत ही भय-भौ हरम ।
जजतु हौं नमि के गुन गायके, जुग-पदाम्बुज प्रीति लगायके ॥
नमि-जिन चरनन जो जन लागे, ताके सब पातक भय भागे ।
तुम चरनन की सेवा पाऊँ, बहुरि न भव-वारिधि भरमाऊँ ॥`,roman:`Jal-phal ādi milāy manoharam, aragh dharat hī bhay-bhau haram.
Jajatu haun Nami ke gun gāyake, jug-padāmbuja preeti lagāyake.
Nami-Jin charanan jo jan lāge, tāke sab pātak bhay bhāge.
Tum charanan kī sevā pāūn, bahuri na bhav-vāridhi bharamāūn.`,mantra:'ॐ ह्रीं श्री नमिनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Namināth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:22,hiName:'श्री नेमिनाथ भगवान्',name:'Shri Neminath Bhagwan',hi:`जल-फल आदि सजि शुचि लाने, आठों दरब मिलाय ।
अष्टम-थिति के राज-करन-कों जजों अंग वसु नाय ॥
दाता मोक्ष के, श्री नेमिनाथ जिनराय, दाता मोक्ष के ।
पशु-करुना-रस धारि जिनेश्वर, तजि नारी गिरनार गयो ॥`,roman:`Jal-phal ādi saji shuchi lāne, āṭhon darab milāy.
Ashtam-thiti ke rāj-karan-kon jajon ang vasu nāy.
Dātā moksh ke, Shri Nemināth Jinrāy, dātā moksh ke.
Pashu-karunā-ras dhāri Jineshwar, taji nārī Girnār gayo.`,mantra:'ॐ ह्रीं श्री नेमिनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Nemināth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:23,hiName:'श्री पार्श्वनाथ भगवान्',name:'Shri Parshvanath Bhagwan',hi:`नीर गंध अक्षतं सुपूष्प चारु लीजिये ।
दीप-धूप-श्रीफलादि अर्घ्य तैं जजीजिये ॥
पार्श्वनाथ देव सेव आपकी करूँ सदा ।
दीजिये निवास मोक्ष, भूलिये नहीं कदा ॥`,roman:`Neer gandh akshatam su-pushp chāru lījiye.
Deep-dhoop-shrīphalādi arghya tai jajījiye.
Pārshvanāth dev sev āpkī karūn sadā.
Dījiye nivās moksh, bhūliye nahīn kadā.`,mantra:'ॐ ह्रीं श्री पार्श्वनाथ-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Pārshvanāth-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'},
      {n:24,hiName:'श्री महावीर भगवान्',name:'Shri Mahavir Bhagwan',hi:`जल-फल वसु सजि हिम-थार, तन-मन मोद धरों ।
गुन गाऊं भव-दधितार, पूजत पाप हरों ॥
श्री वीर महा अतवीर सन्मति-नायक हो ।
जय वर्धमान गुण-धीर सन्मति-दायक हो ॥`,roman:`Jal-phal vasu saji him-thār, tan-man mod dharon.
Gun gāūn bhav-dadhitār, pūjat pāp haron.
Shri Veer Mahā Ativeer Sanmati-nāyak ho.
Jai Vardhamān gun-dheer Sanmati-dāyak ho.`,mantra:'ॐ ह्रीं श्री वर्धमान-जिनेन्द्राय अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।',romanMantra:'Om hrīṁ Shrī Vardhamān-Jinendrāya anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.'}
    ];

    const additionalArghyaData = [
      {hiName:'देव शास्त्र गुरु अर्घ्य',name:'Dev Shastra Guru Arghya',hi:`जल परम उज्ज्वल गंध अक्षत, पुष्प चरु दीपक धरूँ।
वर धूप निर्मल फल विविध, बहु जनम के पातक हरूँ॥
इह भाँति अर्घ चढ़ाय नित भवि, करत शिव-पंक्ति मचाय।
अरिहंत श्रुत सिद्धांत गुरु निर्ग्रन्थ नित पूजौ रचाय॥
वसुविधि अर्घ संजोय के, अति उछाह मन कीन।
सो पाऊं परम पद, देव शास्त्र गुरु तीन॥
ॐ ह्रीं श्री देव-शास्त्र-गुरुभ्यो अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।`,roman:`Jal param ujjval gandh akshat, pushp charu deepak dharon.
Var dhoop nirmal phal vividh, bahu janam ke pātak haron.
Ih bhānti argh chaṛhāy nit bhavi, karat Shiv-pankti machāy.
Arihant shrut siddhānt guru nirgranth nit pūjau rachāy.
Vasuvidhi argh sanjoy ke, ati uchhāh man keen.
So pāūn param pad, Dev Shāstra Guru teen.
Om hrīṁ Shrī Dev-Shāstra-Gurubhyo anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.`},
      {hiName:'विद्यमान बीस तीर्थंकर अर्घ्य',name:'Arghya to the Twenty Present Tirthankaras',hi:`जल फल आठों द्रव्य, अरघ करि प्रीत धरी है।
गणधर इन्द्रन हू तैं, थुति पूरी न करी है॥
अल्प सेवक जानि के (हो), जग तैं लीहु निकार।
सीमंद्धर जिन आदि दे, बीस विदेह-मँझार॥
श्री जिनराज हो, भव-तप-तारन तरन जहाज, श्री जिनराज हो॥
ॐ ह्रीं श्री विद्यमान-विंशति-तीर्थंकरेभ्यो अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।`,roman:`Jal phal āṭhon dravya, aragh kari preet dharī hai.
Ganadhar Indran hū tain, thuti pūrī na karī hai.
Alp sevak jāni ke (ho), jag tain līhu nikār.
Seemandhar Jin ādi de, bees Videh-mañjhār.
Shri Jinrāj ho, bhav-tap-tāran taran jahāj, Shri Jinrāj ho.
Om hrīṁ Shrī vidyamān-viṁshati-teerthankarebhyo anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.`},
      {hiName:'कृत्रिम-अकृत्रिम चैत्यालय अर्घ्य',name:'Arghya to Artificial and Natural Jain Shrines',hi:`कृत्याकृत्रिम-चारु-चैत्य-निलयान् नित्यं त्रिलोकी-गतान्,
वन्दे भावन-व्यन्तर-द्युति-वरान् स्वर्गे च सर्वान् जिनान्।
सद्-गन्ध-अक्षत-पुष्प-दाम-चरुकैः सद्-दीप-धूपैः फलैः,
नीरद्यैः च यजे प्रणम्य शिरसा दुःकर्म-शान्तये॥
ॐ ह्रीं श्री त्रिलोक-सम्बन्धि-कृत्रिमाकृत्रिम-चैत्यालयस्थ-जिनबिम्बेभ्यो अर्घ्यं निर्वपामीति स्वाहा।`,roman:`Krityākritrim-chāru-chaitya-nilayān nityaṁ trilokī-gatān,
Vande bhāvan-vyantar-dyuti-varān svarge cha sarvān Jinān.
Sad-gandh-akshat-pushp-dām-charukaiḥ sad-deep-dhoopaiḥ phalaiḥ,
Neerādyaiḥ cha yaje pranamya shirasā duḥkarma-shāntaye.
Om hrīṁ Shrī trilok-sambandhi-kritrimākritrim-chaityālayastha-jinbimbebhyo arghyaṁ nirvapāmīti svāhā.`},
      {hiName:'सिद्ध परमेष्ठी अर्घ्य',name:'Siddha Parmeshthi Arghya',hi:`जल फल वसु वृन्दा अरघ अमन्दा, जजता आनन्दा के कन्दा।
मेटो भव-फन्दा सब दुख-दन्दा, हे जिन चन्दा तुम वन्दा॥
त्रिभुवन के स्वामी त्रिभुवन नामी, अन्तर्यामी अभिरामी।
शिवपुर विश्रामी निज-निधि पामी, सिद्ध जजौं शिरनाई॥
ॐ ह्रीं श्री अष्टकर्म-विमुक्तेभ्यो सिद्ध-परमेष्ठिभ्यो अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।`,roman:`Jal phal vasu vrindā aragh amandā, jajata ānandā ke kandā.
Meto bhav-phandā sab dukh-dandā, he Jin chandā tum vandā.
Tribhuvan ke swāmī tribhuvan nāmī, antaryāmī abhirāmī.
Shivpur vishrāmī nij-nidhi pāmī, Siddha jajauṁ shirnāī.
Om hrīṁ Shrī ashtakarma-vimuktebhyo Siddha-Parameshthibhyo anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.`},
      {hiName:'चौबीस तीर्थंकर जयमाला अर्घ्य',name:'Combined 24 Tirthankaras Arghya',hi:`जल फल आठों शुचि-सार, ता को अर्घ करूँ।
तुमको अरपों भव-तार, भव तरि मोक्ष वरूँ॥
चौबीसों श्री जिन-चन्द, आनन्द-कन्द सही।
पद जजत हरत भव-फन्द, पावत मोक्ष मही॥
ॐ ह्रीं श्री वृषभादि-वीरान्त-चतुर्विंशति-तीर्थंकरेभ्यो अनर्घ्यपदप्राप्तये अर्घ्यं निर्वपामीति स्वाहा।`,roman:`Jal phal āṭhon shuchi-sār, tā ko argh karon.
Tumko arapun bhav-tār, bhav tari moksh varon.
Chaubeeson Shri Jin-chand, ānand-kand sahī.
Pad jajat harat bhav-phand, pāvat moksh mahī.
Om hrīṁ Shrī Vrishabhādi-Veerānt-chaturviṁshati-teerthankarebhyo anarghya-pada-prāptaye arghyaṁ nirvapāmīti svāhā.`},
      {hiName:'श्री बाहुबली स्वामी का अर्घ्य',name:'Shri Bahubali Swami Arghya',hi:`हूँ शुद्ध निराकुल सिद्धो सम भवलोक हमारा वासा ना।
रिपु राग-द्वेष लगे पीछे, यातें शिवपद को पाया ना॥
निज के गुण में जिन के पाने को, प्रभु अर्घ्य संजोकर लाया हूँ।
हे बाहुबली तुम चरणों में, सुख-सन्मति पाने आया हूँ॥
ॐ ह्रीं श्री बाहुबली जिनेन्द्राय अनर्घ्य पद प्राप्तये अर्घ्यं निर्वपामीति स्वाहा॥`,roman:`Hoon shuddh nirākul siddho sam, bhavlok hamārā vāsā nā.
Ripu rāg-dvesh lage peechhe, yāten Shivpad ko pāyā nā.
Nij ke gun mein Jin ke pāne ko, Prabhu arghya sanjokar lāyā hoon.
He Bāhubali, tum charanon mein, sukh-sanmati pāne āyā hoon.
Om hrīṁ Shrī Bāhubali Jinendrāya anarghya-pad-prāptaye arghyaṁ nirvapāmīti svāhā.`}
    ];
