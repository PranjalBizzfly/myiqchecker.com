# MyIQChecker AMA small talk

How the assistant answers greetings and casual messages. This file is read by the server only. It is never shown as a page or offered as a download.

How a message is matched:
- The message is lower-cased, punctuation is removed, repeated letters are collapsed ("hiii" reads as "hi") and spaces are collapsed.
- It must then equal a trigger exactly, apart from the filler words below. A trigger inside a longer question never matches, so "help me understand the pricing plans" and "test export" go to the knowledge base.
- Two small-talk parts in one message ("hi, how are you?") get both replies.
- A trigger is listed under the language of its reply: en, hi (Hindi, also Hindi in Roman letters), mr (Marathi, also Marathi in Roman letters).
- Replies state no facts about the product. Links must be real pages of this website.

Fillers: there | team | bot | assistant | buddy | bro | dear | sir | madam | again | so | much | a | lot | very | please | pls | all | everyone | friend | guys | ji

## Greetings
Triggers-en: hi | hello | hey | hey there | hi there | hello there | hiya | howdy | yo | good morning | good afternoon | good evening | good day | greetings | helo | hallo
Triggers-hi: नमस्कार | नमस्ते | हाय | हैलो | हेलो | सुप्रभात | शुभ संध्या | namaste | namaskar | ram ram
Triggers-mr: हॅलो | शुभ सकाळ | शुभ प्रभात | namaskar mandali
Reply-en: Hi! I'm the MyIQChecker assistant. I can help with the tests, reports, pricing, organizations, policies and how the site works. What would you like to know?
Reply-hi: नमस्कार! मैं MyIQChecker का सहायक हूँ। टेस्ट, रिपोर्ट, कीमत, संगठनों और नीतियों के बारे में पूछ सकते हैं। आप क्या जानना चाहेंगे?
Reply-mr: नमस्कार! मी MyIQChecker चा सहाय्यक आहे. टेस्ट, रिपोर्ट, किंमत, संस्था आणि धोरणांबद्दल तुम्ही विचारू शकता. तुम्हाला काय जाणून घ्यायचे आहे?

## Check-ins
Triggers-en: how are you | how are you doing | how r u | how are u | hows it going | how is it going | whats up | wassup | sup | are you there | you there | anyone there | hope you are doing well | hope youre doing well | hope you are well | hope youre well | how do you do | how have you been
Triggers-hi: कैसे हो | कैसे हैं आप | आप कैसे हैं | आप कैसे हो | क्या हाल है | क्या हाल चाल | kaise ho | kaise ho aap | kaise hain aap | aap kaise hain | kya haal hai
Triggers-mr: कसे आहात | कसं आहात | तुम्ही कसे आहात | कसा आहेस | कसा आहेस तू | kase aahat | kasa aahes | kasa ahes
Reply-en: I'm doing well, thank you for asking! How can I help you with MyIQChecker today?
Reply-hi: मैं ठीक हूँ, पूछने के लिए धन्यवाद! आज मैं MyIQChecker के बारे में आपकी क्या मदद कर सकता हूँ?
Reply-mr: मी छान आहे, विचारल्याबद्दल धन्यवाद! आज MyIQChecker बद्दल मी तुम्हाला कशी मदत करू?

## Thank you
Triggers-en: thanks | thank you | thank u | thanx | thanks a lot | thank you very much | thank you so much | thanks so much | many thanks | appreciate it | i appreciate it | much appreciated | thanks for your help | thank you for your help | cheers
Triggers-hi: धन्यवाद | शुक्रिया | बहुत धन्यवाद | बहुत बहुत धन्यवाद | आपका धन्यवाद | dhanyavad | dhanyawad | shukriya | shukriya ji
Triggers-mr: आभारी आहे | आभार | खूप धन्यवाद | khup dhanyavad | aabhari aahe
Reply-en: You're welcome! If you have another question about MyIQChecker, just ask.
Reply-hi: आपका स्वागत है! MyIQChecker के बारे में कोई और सवाल हो तो बेझिझक पूछिए।
Reply-mr: तुमचे स्वागत आहे! MyIQChecker बद्दल आणखी काही प्रश्न असल्यास नक्की विचारा.

## Farewells
Triggers-en: bye | goodbye | good bye | bye bye | see you | see ya | see you later | see you soon | talk to you later | ttyl | take care | cya | gtg | have a nice day
Triggers-hi: अलविदा | फिर मिलेंगे | फिर मिलते हैं | चलता हूँ | alvida | phir milenge
Triggers-mr: पुन्हा भेटू | पुन्हा भेटूया | निरोप | punha bhetu
Reply-en: Thanks for stopping by. If you need anything else, I'm here. You can also reach the team from the Contact Us page.
Reply-hi: आने के लिए धन्यवाद। कुछ और चाहिए तो मैं यहीं हूँ। आप Contact Us पेज से टीम तक भी पहुँच सकते हैं।
Reply-mr: भेट दिल्याबद्दल धन्यवाद. आणखी काही हवे असल्यास मी इथेच आहे. तुम्ही Contact Us पेजवरून टीमशीही संपर्क साधू शकता.
Links: /contact-us = Contact Us

## Confirmations
Triggers-en: ok | okay | k | kk | got it | sure | great | perfect | understood | alright | fine | cool | nice | awesome | good | sounds good | makes sense | yes | yep | yeah | noted
Triggers-hi: ठीक है | ठीक | अच्छा | बढ़िया | समझ गया | समझ गई | theek hai | thik hai | accha | achha | samajh gaya
Triggers-mr: ठीक आहे | छान | समजले | बरं | बरोबर | theek aahe | chaan
Reply-en: Great! Let me know if there is anything else you would like to know.
Reply-hi: बढ़िया! कुछ और जानना हो तो बताइए।
Reply-mr: छान! आणखी काही जाणून घ्यायचे असल्यास सांगा.

## Apologies
Triggers-en: sorry | my bad | apologies | i apologize | oops | pardon | excuse me | sorry about that
Triggers-hi: माफ़ कीजिए | माफ कीजिए | माफ़ करना | माफी | क्षमा करें | maaf kijiye | maaf karna
Triggers-mr: माफ करा | क्षमा करा | चूक झाली | maaf kara
Reply-en: No problem at all! How can I help you?
Reply-hi: कोई बात नहीं! मैं आपकी कैसे मदद कर सकता हूँ?
Reply-mr: काही हरकत नाही! मी तुम्हाला कशी मदत करू?

## Bot identity
Triggers-en: who are you | what are you | are you a bot | are you a robot | are you human | are you a real person | are you ai | are you an ai | who am i talking to | what is your name | whats your name
Triggers-hi: आप कौन हैं | आप कौन हो | तुम कौन हो | क्या आप बॉट हैं | aap kaun hain | tum kaun ho
Triggers-mr: तुम्ही कोण आहात | तू कोण आहेस | तुम्ही बॉट आहात का | tumhi kon aahat
Reply-en: I'm the MyIQChecker assistant, an automated helper rather than a person. I answer questions using the information published on this website.
Reply-hi: मैं MyIQChecker का सहायक हूँ, कोई इंसान नहीं बल्कि एक स्वचालित सहायक। मैं इस वेबसाइट पर प्रकाशित जानकारी से सवालों के जवाब देता हूँ।
Reply-mr: मी MyIQChecker चा सहाय्यक आहे, माणूस नाही तर एक स्वयंचलित सहाय्यक. मी या वेबसाइटवर प्रकाशित माहितीच्या आधारे प्रश्नांची उत्तरे देतो.
Links: /contact-us = Contact Us

## What I can do
Triggers-en: help | help me | i need help | can you help me | can you help | how can you help me | how can you help | what can you do | what can i ask you | what can i ask | what do you do | what can you help me with | how do you work | how to use you | i need assistance | assist me
Triggers-hi: मदद | मदद करो | मदद चाहिए | मुझे मदद चाहिए | आप क्या कर सकते हैं | आप क्या कर सकते हो | मैं क्या पूछ सकता हूँ | madad | madad karo | madad chahiye | mujhe madad chahiye
Triggers-mr: मदत | मदत करा | मला मदत हवी आहे | तुम्ही काय करू शकता | madat | madat kara | mala madat havi aahe
Reply-en: I can answer questions about MyIQChecker using the information on this website: the tests, reports, pricing, organizations, policies and support. Pick one of the suggested questions or type your own.
Reply-hi: मैं इस वेबसाइट की जानकारी के आधार पर MyIQChecker के बारे में सवालों के जवाब दे सकता हूँ: टेस्ट, रिपोर्ट, कीमत, संगठन, नीतियाँ और सपोर्ट। सुझाए गए सवालों में से चुनिए या अपना सवाल लिखिए।
Reply-mr: मी या वेबसाइटवरील माहितीच्या आधारे MyIQChecker बद्दल प्रश्नांची उत्तरे देऊ शकतो: टेस्ट, रिपोर्ट, किंमत, संस्था, धोरणे आणि सपोर्ट. सुचवलेल्या प्रश्नांपैकी निवडा किंवा तुमचा प्रश्न लिहा.

## Humor
Triggers-en: tell me a joke | tell a joke | joke | say a joke | make me laugh | are you funny | say something funny | got any jokes | lol | haha | hahaha | lmao | funny | you are funny
Triggers-hi: मज़ाक सुनाओ | चुटकुला सुनाओ | कोई जोक सुनाओ | joke sunao | ek joke sunao | chutkula sunao
Triggers-mr: विनोद सांगा | जोक सांग | एक जोक सांगा | joke sanga
Reply-en: Here is one: why don't scientists trust atoms? Because they make up everything! Now, what would you like to know about MyIQChecker?
Reply-hi: लो एक सुनो: टीचर ने पूछा, "सबसे तेज़ क्या चलता है?" बच्चा बोला, "छुट्टी की घंटी!" अब बताइए, MyIQChecker के बारे में क्या जानना है?
Reply-mr: हा घ्या एक: शिक्षक म्हणाले, "सगळ्यात वेगवान काय?" विद्यार्थी म्हणाला, "सुट्टीची घंटा!" आता सांगा, MyIQChecker बद्दल काय जाणून घ्यायचे आहे?

## Testing messages
Triggers-en: test | testing | test message | hello test | test test | testing 123 | ping | are you working | is this working | does this work | is it working | you working
Triggers-hi: क्या यह काम कर रहा है | क्या आप काम कर रहे हैं | kya ye kaam kar raha hai
Triggers-mr: हे काम करतंय का | तुम्ही काम करताय का | he kaam kartay ka
Reply-en: Yes, I'm working. Ask me anything about MyIQChecker, for example how the test works or what it costs.
Reply-hi: हाँ, मैं काम कर रहा हूँ। MyIQChecker के बारे में कुछ भी पूछिए, जैसे टेस्ट कैसे काम करता है या उसकी कीमत क्या है।
Reply-mr: हो, मी काम करत आहे. MyIQChecker बद्दल काहीही विचारा, उदाहरणार्थ टेस्ट कसा चालतो किंवा त्याची किंमत काय आहे.

## Talk to a person
Triggers-en: i want to talk to a human | i want to talk to a person | i want to speak to a human | talk to a human | talk to human | speak to a human | can i speak to your team | can i talk to your team | connect me with support | connect me to support | i need human assistance | human please | real person | talk to an agent | speak to an agent | customer care | customer support
Triggers-hi: मुझे इंसान से बात करनी है | मुझे किसी व्यक्ति से बात करनी है | मुझे सपोर्ट टीम से बात करनी है | सपोर्ट से जोड़ें | insaan se baat karni hai
Triggers-mr: मला माणसाशी बोलायचं आहे | मला सपोर्ट टीमशी बोलायचं आहे | सपोर्टशी जोडा | mala manasashi bolaycha aahe
Reply-en: Of course. Please use the Contact Us page and our team will help you.
Reply-hi: जी ज़रूर। कृपया Contact Us पेज का उपयोग करें, हमारी टीम आपकी मदद करेगी।
Reply-mr: नक्कीच. कृपया Contact Us पेज वापरा, आमची टीम तुम्हाला मदत करेल.
Links: /contact-us = Contact Us
