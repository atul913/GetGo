// client/js/hindi-translate.js
// Bidirectional English <-> Hindi translation engine for GetGo (Commuter, Driver & Auth/Landing)
(function () {
    const STORAGE_KEY = "getgo_language";

    // Exact English -> Hindi dictionary (keys normalized with collapsed whitespace)
    const HI_DICT = {
        // Page Titles
        "GetGo — Know Exactly Where Your Bus Is": "GetGo — जानें आपकी बस ठीक कहाँ है",
        "GetGo — Commuter Login": "GetGo — यात्री लॉगिन",
        "GetGo — Driver Login": "GetGo — ड्राइवर लॉगिन",
        "GetGo — Commuter Dashboard": "GetGo — यात्री डैशबोर्ड",
        "GetGo — Driver Dashboard": "GetGo — ड्राइवर डैशबोर्ड",

        // Common / Brand / Auth / Landing
        "GetGo": "GetGo",
        "GetGo Home": "GetGo होम",
        "DRIVER": "ड्राइवर",
        "Commuter login": "यात्री लॉगिन",
        "Commuter Login": "यात्री लॉगिन",
        "Driver login": "ड्राइवर लॉगिन",
        "Driver Login": "ड्राइवर लॉगिन",
        "Commuter Dashboard": "यात्री डैशबोर्ड",
        "Driver Dashboard": "ड्राइवर डैशबोर्ड",
        "Logout": "लॉगआउट",
        "Log out": "लॉगआउट",
        "Back to role select": "भूमिका चयन पर वापस जाएं",
        "Back to Home": "होम पर वापस जाएं",
        "Back": "वापस",
        "Continue": "आगे बढ़ें",
        "Cancel": "रद्द करें",
        "Save": "सहेजें",
        "Edit": "संपादित करें",
        "Close": "बंद करें",
        "Clear": "साफ़ करें",
        "History": "इतिहास",
        "Loading...": "लोड हो रहा है...",
        "Online": "ऑनलाइन",
        "Open menu": "मेनू खोलें",

        // Landing page
        "GetGo - Indore": "GetGo - इंदौर",
        "Know exactly where": "जानें ठीक कहाँ",
        "your bus": "आपकी बस",
        "is.": "है।",
        "Know exactly where your bus is.": "जानें आपकी बस ठीक कहाँ है।",
        "GetGo puts real-time vehicle positions in commuters' pockets and keeps drivers on headway — one network, two purpose-built logins.": "GetGo यात्रियों की जेब में लाइव बस लोकेशन पहुँचाता है और ड्राइवरों को समय पर रखता है — एक नेटवर्क, दो विशेष लॉगिन।",
        "I'm a commuter": "मैं एक यात्री हूँ",
        "I'm a driver": "मैं एक ड्राइवर हूँ",
        "Track live buses & view stop arrival ETAs": "लाइव बसें ट्रैक करें और स्टॉप आगमन समय देखें",
        "Broadcast GPS telemetry & manage shift": "GPS लोकेशन प्रसारित करें और शिफ्ट प्रबंधित करें",
        "FOR RIDERS": "यात्रियों के लिए",
        "Commuter portal": "यात्री पोर्टल",
        "Find live buses, set arrival alerts, and save your favourite stops.": "लाइव बसें खोजें, आगमन अलर्ट सेट करें और अपने पसंदीदा स्टॉप सहेजें।",
        "FOR OPERATORS": "ऑपरेटरों के लिए",
        "Driver portal": "ड्राइवर पोर्टल",
        "Run your shift, keep headway, and report incidents in one tap.": "अपनी शिफ्ट चलाएँ, समय बनाए रखें और एक टैप में घटनाओं की रिपोर्ट करें।",
        "Smart Assistance": "स्मार्ट सहायता",
        "24/7 AI Transit Support (GoBuddy)": "24/7 AI ट्रांज़िट सहायता (GoBuddy)",
        "GoBuddy provides instant, intelligent transit guidance directly inside your dashboard.": "GoBuddy आपके डैशबोर्ड के अंदर ही तुरंत और स्मार्ट ट्रांज़िट मार्गदर्शन प्रदान करता है।",
        "Instant answers to stop, route, and timing queries": "स्टॉप, रूट और समय से जुड़े सवालों के तुरंत जवाब",
        "Local Indore route recommendations": "स्थानीय इंदौर रूट सुझाव",
        "Integrated support tools and quick answers": "एकीकृत सहायता टूल और त्वरित उत्तर",
        "Access GoBuddy in App": "ऐप में GoBuddy खोलें",
        "Our Core Platform": "हमारा मुख्य प्लेटफ़ॉर्म",
        "Built for Real-World Urban Transit": "वास्तविक शहरी परिवहन के लिए निर्मित",
        "Everything you need to navigate or operate Indore's bus network with zero guesswork.": "बिना किसी अनुमान के इंदौर बस नेटवर्क में यात्रा या संचालन करने के लिए आवश्यक सब कुछ।",
        "Instant Phone OTP Login": "तुरंत फ़ोन OTP लॉगिन",
        "No passwords to remember. Log in securely within seconds using a 4-digit SMS OTP on your mobile number.": "पासवर्ड याद रखने की ज़रूरत नहीं। अपने मोबाइल नंबर पर 4-अंकीय SMS OTP से सेकंडों में सुरक्षित लॉगिन करें।",
        "Verified Indore Routes": "सत्यापित इंदौर रूट",
        "Accurate bus stop locations and schedules covering major corridors like Palasia, Vijay Nagar, Geeta Bhawan & Airport.": "पलासिया, विजय नगर, गीता भवन और एयरपोर्ट जैसे प्रमुख मार्गों के सटीक बस स्टॉप और समय।",
        "Battery & Speed Optimized": "बैटरी और स्पीड के लिए अनुकूलित",
        "Lightweight progressive web technology designed for fast loading and low battery consumption on any mobile device.": "किसी भी मोबाइल डिवाइस पर तेज़ लोडिंग और कम बैटरी खपत के लिए डिज़ाइन किया गया।",
        "© 2026 GetGo Transit Technologies. Real-time bus tracking and dispatch platform for Indore, Madhya Pradesh.": "© 2026 GetGo ट्रांज़िट टेक्नोलॉजीज़। इंदौर, मध्य प्रदेश के लिए रीयल-टाइम बस ट्रैकिंग और डिस्पैच प्लेटफ़ॉर्म।",

        // Login pages
        "Authenticate via your phone number to track buses in real time.": "रीयल-टाइम में बसें ट्रैक करने के लिए अपने फ़ोन नंबर से सत्यापित करें।",
        "Enter your phone number": "अपना फ़ोन नंबर दर्ज करें",
        "We'll send a one-time verification code to your number.": "हम आपके नंबर पर एक बार का सत्यापन कोड भेजेंगे।",
        "Mobile Number": "मोबाइल नंबर",
        "10-digit number": "10-अंकीय नंबर",
        "GetGo Live App": "GetGo लाइव ऐप",
        "Never miss your bus again": "अब कभी अपनी बस न छोड़ें",
        "Live bus tracking on map": "मैप पर लाइव बस ट्रैकिंग",
        "Nearest stop arrival times": "नज़दीकी स्टॉप पर आने का समय",
        "GetGo Driver App": "GetGo ड्राइवर ऐप",
        "Track routes & trips seamlessly": "रूट और यात्राएँ आसानी से ट्रैक करें",
        "Live coordinates broadcasting": "लाइव लोकेशन प्रसारण",
        "Send OTP": "OTP भेजें",
        "Get OTP": "OTP प्राप्त करें",
        "Sending...": "भेजा जा रहा है...",
        "Verify your number": "अपना नंबर सत्यापित करें",
        "Enter 4-digit code": "4-अंकीय कोड दर्ज करें",
        "Confirm & Access": "पुष्टि करें और प्रवेश करें",
        "Verify & Login": "सत्यापित करें और लॉगिन करें",
        "Verifying...": "सत्यापित हो रहा है...",
        "Change Number": "नंबर बदलें",
        "Please enter a valid 10-digit number": "कृपया एक मान्य 10-अंकीय नंबर दर्ज करें",
        "Enter a valid 10-digit phone number": "कृपया एक मान्य 10-अंकीय फ़ोन नंबर दर्ज करें",
        "OTP sent successfully!": "OTP सफलतापूर्वक भेजा गया!",
        "OTP sent successfully": "OTP सफलतापूर्वक भेजा गया",
        "Failed to send OTP": "OTP भेजने में विफल",
        "Network connection error": "नेटवर्क कनेक्शन त्रुटि",
        "Please enter all 4 OTP digits": "कृपया सभी 4 OTP अंक दर्ज करें",
        "Enter a valid 4-digit OTP": "कृपया मान्य 4-अंकीय OTP दर्ज करें",
        "Login approved! Redirecting...": "लॉगिन स्वीकृत! आगे ले जाया जा रहा है...",
        "Login successful!": "लॉगिन सफल!",
        "Incorrect OTP. Try again.": "गलत OTP। फिर से प्रयास करें।",
        "Invalid OTP": "अमान्य OTP",

        // Commuter Dashboard - Home & Planner & Map
        "Enter destination": "गंतव्य दर्ज करें",
        "Enter destination...": "गंतव्य दर्ज करें...",
        "Starting point...": "प्रारंभिक स्थान...",
        "Search location or bus stop...": "स्थान या बस स्टॉप खोजें...",
        "Search stop": "स्टॉप खोजें",
        "Enter stop name": "स्टॉप का नाम दर्ज करें",
        "Nearest bus stop": "सबसे नज़दीकी बस स्टॉप",
        "See all stops": "सभी स्टॉप देखें",
        "See all buses": "सभी बसें देखें",
        "Buses around you": "आपके आस-पास की बसें",
        "Near you": "आपके पास",
        "Map Style": "मैप शैली",
        "Standard": "मानक",
        "Satellite": "सैटेलाइट",
        "Terrain": "भू-भाग",
        "Dark": "डार्क",
        "Zoom in": "ज़ूम इन",
        "Zoom out": "ज़ूम आउट",
        "Reset": "रीसेट",
        "Traffic": "ट्रैफ़िक",
        "Flowing": "सुगम",
        "Moderate": "मध्यम",
        "Heavy": "भारी",
        "Bus Stop": "बस स्टॉप",
        "Stop Name": "स्टॉप का नाम",
        "Trip Details": "यात्रा विवरण",
        "All": "सभी",
        "Direct": "सीधी",
        "LIVE": "लाइव",
        "LIVE BUS": "लाइव बस",
        "Live Tracking Active": "लाइव ट्रैकिंग सक्रिय",
        "Driver:": "ड्राइवर:",
        "Started:": "शुरू हुआ:",
        "Updated:": "अपडेट किया गया:",
        "No recent searches": "कोई हाल की खोज नहीं",
        "Your search history will appear here.": "आपका खोज इतिहास यहाँ दिखाई देगा।",
        "Loading recent searches...": "हाल की खोजें लोड हो रही हैं...",
        "Your location": "आपका स्थान",
        "No locations found": "कोई स्थान नहीं मिला",
        "Acquiring Current Location...": "वर्तमान स्थान प्राप्त किया जा रहा है...",
        "Please enable location access or select a starting bus stop.": "कृपया लोकेशन एक्सेस चालू करें या प्रारंभिक बस स्टॉप चुनें।",
        "Planning your route...": "आपका रूट तैयार किया जा रहा है...",
        "Route Planning Failed": "रूट प्लानिंग विफल",
        "Server Connection Failed": "सर्वर कनेक्शन विफल",
        "Could not connect to route planning servers. Please try again.": "रूट प्लानिंग सर्वर से कनेक्ट नहीं हो सका। कृपया फिर प्रयास करें।",
        "No Direct Routes Found": "कोई सीधा रूट नहीं मिला",
        "We couldn't find a direct bus route connecting these points. Try searching close to major stops.": "इन स्थानों को जोड़ने वाला कोई सीधा बस रूट नहीं मिला। प्रमुख स्टॉप के पास खोजने का प्रयास करें।",
        "Passed stop": "स्टॉप पार हो चुका है",
        "BUS PASSED STOP": "बस स्टॉप से आगे निकल चुकी है",
        "Bus from:": "बस यहाँ से:",
        "Interval:": "अंतराल:",
        "Every 15 min": "हर 15 मिनट",
        "Start Bus Stop:": "प्रारंभिक बस स्टॉप:",
        "End Bus Stop:": "अंतिम बस स्टॉप:",
        "Track Bus": "बस ट्रैक करें",
        "Your destination": "आपका गंतव्य",
        "Arrived": "पहुँच गए",
        "Searching stops...": "स्टॉप खोजे जा रहे हैं...",
        "No stops found": "कोई स्टॉप नहीं मिला",
        "Try searching with a different name.": "किसी अन्य नाम से खोजने का प्रयास करें।",
        "Search failed": "खोज विफल",
        "Connection error": "कनेक्शन त्रुटि",
        "Fetching live buses...": "लाइव बसें प्राप्त की जा रही हैं...",
        "No live buses right now": "अभी कोई लाइव बस नहीं है",
        "No buses are currently active on the road": "वर्तमान में सड़क पर कोई बस सक्रिय नहीं है",
        "No live buses active": "कोई लाइव बस सक्रिय नहीं है",
        "There are currently no active drivers broadcasting location on routes passing through this stop.": "वर्तमान में इस स्टॉप से गुज़रने वाले रूटों पर कोई सक्रिय ड्राइवर लोकेशन प्रसारित नहीं कर रहा है।",
        "Failed to load live buses": "लाइव बसें लोड करने में विफल",
        "Checking live buses...": "लाइव बसें जाँची जा रही हैं...",
        "There are currently no active buses on routes passing through this stop.": "वर्तमान में इस स्टॉप से गुज़रने वाले रूटों पर कोई सक्रिय बस नहीं है।",
        "Resolving route stops...": "रूट के स्टॉप लोड हो रहे हैं...",
        "Failed to load route stops": "रूट के स्टॉप लोड करने में विफल",
        "No assigned route for this bus": "इस बस के लिए कोई रूट निर्धारित नहीं है",
        "Active": "सक्रिय",
        "No live bus currently approaching your boarding stop": "वर्तमान में कोई लाइव बस आपके बोर्डिंग स्टॉप की ओर नहीं आ रही है",
        "Geolocation not supported": "जियोलोकेशन समर्थित नहीं है",
        "Location access denied": "लोकेशन एक्सेस अस्वीकृत",
        "Location information is unavailable": "लोकेशन जानकारी उपलब्ध नहीं है",
        "Location request timed out": "लोकेशन अनुरोध का समय समाप्त हुआ",

        // Driver Dashboard
        "Driver Panel": "ड्राइवर पैनल",
        "Manage your active bus trip and transmit GPS tracking coordinates to live commuters.": "अपनी सक्रिय बस यात्रा प्रबंधित करें और लाइव यात्रियों को GPS ट्रैकिंग निर्देशांक भेजें।",
        "System Offline": "सिस्टम ऑफ़लाइन",
        "Trip has not been started yet.": "यात्रा अभी शुरू नहीं हुई है।",
        "Transmitting live coordinates...": "लाइव निर्देशांक भेजे जा रहे हैं...",
        "Bus / Vehicle Code": "बस / वाहन कोड",
        "e.g. MH12-AB-9876 or BUS-101": "उदा. MP09-AB-1234 या BUS-101",
        "Assigned Route": "निर्धारित रूट",
        "Select Route (Optional)": "रूट चुनें (वैकल्पिक)",
        "Start Live Trip": "लाइव यात्रा शुरू करें",
        "Starting...": "शुरू हो रहा है...",
        "Broadcasting Coordinates": "निर्देशांक प्रसारित हो रहे हैं",
        "Latitude": "अक्षांश",
        "Longitude": "देशांतर",
        "Broadcast Log": "प्रसारण लॉग",
        "[system] ready to transmit…": "[सिस्टम] प्रसारण के लिए तैयार…",
        "End Trip & Stop": "यात्रा समाप्त करें और रोकें",
        "Navigate on map": "मैप पर नेविगेट करें",
        "Live Tracking": "लाइव ट्रैकिंग",
        "Please enter a Bus ID": "कृपया बस ID दर्ज करें",
        "Failed to start trip": "यात्रा शुरू करने में विफल",
        "Failed to communicate with server": "सर्वर से संपर्क करने में विफल",
        "Trip successfully closed.": "यात्रा सफलतापूर्वक समाप्त हुई।",
        "Server trip closure error.": "सर्वर पर यात्रा समाप्ति त्रुटि।",
        "Tracking stopped.": "ट्रैकिंग रोकी गई।",
        "Connection offline. Retrying...": "कनेक्शन ऑफ़लाइन है। पुनः प्रयास किया जा रहा है...",

        // Side Panel, Profile, Language, SOS, Support, Consent, Settings
        "Account": "खाता",
        "Profile": "प्रोफ़ाइल",
        "Profile Upload": "प्रोफ़ाइल अपलोड",
        "Bus stops near me": "मेरे पास के बस स्टॉप",
        "Change language": "भाषा बदलें",
        "SOS & Emergency": "SOS और आपातकालीन",
        "Customer support": "ग्राहक सहायता",
        "Manage Consent": "सहमति प्रबंधन",
        "Account settings": "खाता सेटिंग्स",
        "Account Settings": "खाता सेटिंग्स",
        "Terms and conditions": "नियम और शर्तें",
        "Terms & Conditions": "नियम और शर्तें",
        "My travel profile": "मेरी यात्रा प्रोफ़ाइल",
        "Your response would help us tailor the app experience more effectively.": "आपकी जानकारी हमें ऐप के अनुभव को बेहतर बनाने में मदद करेगी।",
        "Driver profile": "ड्राइवर प्रोफ़ाइल",
        "Keep your operator profile updated for verified passenger safety.": "सत्यापित यात्री सुरक्षा के लिए अपनी ऑपरेटर प्रोफ़ाइल अपडेट रखें।",
        "Name": "नाम",
        "Driver Name": "ड्राइवर का नाम",
        "Enter name": "नाम दर्ज करें",
        "Email ID": "ईमेल ID",
        "Enter email": "ईमेल दर्ज करें",
        "What's your age?": "आपकी उम्र क्या है?",
        "Age": "उम्र",
        "Enter age": "उम्र दर्ज करें",
        "Gender": "लिंग",
        "Male": "पुरुष",
        "Female": "महिला",
        "Third gender": "अन्य लिंग",
        "Name is required": "नाम आवश्यक है",
        "Profile updated successfully!": "प्रोफ़ाइल सफलतापूर्वक अपडेट हुई!",
        "Error saving profile details": "प्रोफ़ाइल विवरण सहेजने में त्रुटि",
        "Profile picture uploaded successfully!": "प्रोफ़ाइल फ़ोटो सफलतापूर्वक अपलोड हुई!",
        "No image selected": "कोई छवि चयनित नहीं है",
        "Cropper not loaded. Uploading directly...": "क्रॉपर लोड नहीं हुआ। सीधे अपलोड किया जा रहा है...",
        "Cropper init failed. Uploading directly...": "क्रॉपर प्रारंभ नहीं हो सका। सीधे अपलोड किया जा रहा है...",
        "Crop Profile Picture": "प्रोफ़ाइल फ़ोटो क्रॉप करें",
        "Crop & Save": "क्रॉप करें और सहेजें",

        // Language Picker
        "Language": "भाषा",
        "Select Language": "भाषा चुनें",
        "English": "English (अंग्रेज़ी)",
        "Hindi": "हिन्दी (Hindi)",
        "Switch language": "भाषा बदलें",

        // SOS
        "Call Emergency (112)": "आपातकालीन कॉल (112)",
        "Call 112 (National Emergency)?": "क्या 112 (राष्ट्रीय आपातकालीन सेवा) पर कॉल करें?",
        "Emergency Contacts": "आपातकालीन संपर्क",
        "Police": "पुलिस",
        "Dial 100": "100 डायल करें",
        "Ambulance": "एम्बुलेंस",
        "Dial 108": "108 डायल करें",
        "Fire Brigade": "दमकल विभाग",
        "Dial 101": "101 डायल करें",
        "AICTSL Helpline": "AICTSL हेल्पलाइन",
        "Transit Depot Helpline": "ट्रांज़िट डिपो हेल्पलाइन",
        "Indore City Bus Authority": "इंदौर सिटी बस प्राधिकरण",
        "Share your location": "अपना स्थान साझा करें",
        "with emergency contacts before calling. Enable location access for faster response.": "कॉल करने से पहले आपातकालीन संपर्कों के साथ। तेज़ सहायता के लिए लोकेशन एक्सेस चालू रखें।",

        // GoBuddy Support Chat
        "GoBuddy": "GoBuddy",
        "Clear chat": "चैट साफ़ करें",
        "Ask me anything about transit...": "ट्रांज़िट के बारे में कुछ भी पूछें...",
        "Ask about routes, shifts, or buses...": "रूट, शिफ्ट या बसों के बारे में पूछें...",
        "Stops near me": "मेरे पास के स्टॉप",
        "Live buses": "लाइव बसें",
        "Plan a route": "रूट प्लान करें",
        "How GetGo works": "GetGo कैसे काम करता है",
        "My active trip status": "मेरी सक्रिय यात्रा की स्थिति",
        "Route information": "रूट जानकारी",
        "How to broadcast GPS": "GPS प्रसारित कैसे करें",
        "Open Route Planner": "रूट प्लानर खोलें",
        "Explore Bus Stop": "बस स्टॉप देखें",
        "Open Live Bus Map": "लाइव बस मैप खोलें",
        "Track active buses across Indore": "इंदौर भर में सक्रिय बसें ट्रैक करें",
        "Emergency SOS Panel": "आपातकालीन SOS पैनल",
        "Emergency & Depot Helpline": "आपातकालीन और डिपो हेल्पलाइन",
        "Open Settings": "सेटिंग्स खोलें",
        "Driver Settings": "ड्राइवर सेटिंग्स",
        "Edit profile and photo": "प्रोफ़ाइल और फ़ोटो संपादित करें",
        "Edit operator profile": "ऑपरेटर प्रोफ़ाइल संपादित करें",
        "Privacy preferences": "गोपनीयता प्राथमिकताएँ",
        "Privacy & permissions": "गोपनीयता और अनुमतियाँ",
        "Start Trip Broadcast": "यात्रा प्रसारण शुरू करें",
        "Begin GPS transmission for your route": "अपने रूट के लिए GPS प्रसारण शुरू करें",
        "Action": "कार्रवाई",
        "Tap to view": "देखने के लिए टैप करें",
        "Something went wrong.": "कुछ गलत हो गया।",
        "I'm having trouble connecting right now. Please check your internet and try again.": "अभी कनेक्ट करने में समस्या आ रही है। कृपया अपना इंटरनेट जांचें और फिर प्रयास करें।",

        // Consent & Settings & Modals
        "Control how GetGo uses your data. Your privacy matters — toggle what you're comfortable sharing.": "नियंत्रित करें कि GetGo आपके डेटा का उपयोग कैसे करता है। आपकी गोपनीयता महत्वपूर्ण है — जो साझा करना चाहें उसे चुनें।",
        "Location Tracking": "लोकेशन ट्रैकिंग",
        "Used to show nearby buses & stops": "नज़दीकी बसें और स्टॉप दिखाने के लिए",
        "Analytics & Usage": "विश्लेषण और उपयोग",
        "Help us improve the app experience": "ऐप अनुभव को बेहतर बनाने में मदद करें",
        "Notifications": "सूचनाएँ",
        "Bus arrival alerts & updates": "बस आगमन अलर्ट और अपडेट",
        "Personalisation": "वैयक्तिकरण",
        "Tailored suggestions based on travel": "यात्रा के आधार पर व्यक्तिगत सुझाव",
        "Preferences are saved locally. Read our": "प्राथमिकताएँ स्थानीय रूप से सहेजी जाती हैं। हमारी",
        "Privacy Policy": "गोपनीयता नीति",
        "Privacy policy": "गोपनीयता नीति",
        "to learn more.": "पढ़ें।",
        "Control driver data settings and tracking permissions.": "ड्राइवर डेटा सेटिंग्स और ट्रैकिंग अनुमतियाँ नियंत्रित करें।",
        "GPS Broadcasting": "GPS प्रसारण",
        "Transmit live location during active shifts": "सक्रिय शिफ्ट के दौरान लाइव लोकेशन प्रसारित करें",
        "Telemetry & Analytics": "टेलीमेट्री और विश्लेषण",
        "Route timing and headway analytics": "रूट समय और अंतराल विश्लेषण",
        "Shift Notifications": "शिफ्ट सूचनाएँ",
        "Schedule alerts & route advisories": "शेड्यूल अलर्ट और रूट सलाह",
        "App version": "ऐप संस्करण",
        "Delete Account": "खाता हटाएँ",
        "Welcome to": "स्वागत है",
        "GetGo / Transitly": "GetGo / Transitly",
        "GetGo / Transitly Driver Portal": "GetGo / Transitly ड्राइवर पोर्टल",
        ". By accessing our live public transit tracking service, you agree to these terms:": "। हमारी लाइव सार्वजनिक परिवहन ट्रैकिंग सेवा का उपयोग करके, आप इन शर्तों से सहमत होते हैं:",
        ". Operating terms:": "। संचालन शर्तें:",
        "Service Scope:": "सेवा का दायरा:",
        "Real-time vehicle positions and arrival forecasts are estimations based on GPS broadcasts from transit operators.": "रीयल-टाइम वाहन स्थिति और आगमन पूर्वानुमान ट्रांज़िट ऑपरेटरों के GPS प्रसारण पर आधारित अनुमान हैं।",
        "Acceptable Use:": "स्वीकार्य उपयोग:",
        "Users agree not to misuse emergency assistance features, spam the system, or attempt unauthorized API requests.": "उपयोगकर्ता आपातकालीन सहायता सुविधाओं का दुरुपयोग न करने, सिस्टम में स्पैम न करने और अनधिकृत API अनुरोध न करने के लिए सहमत हैं।",
        "Safety:": "सुरक्षा:",
        "Transit data is provided to assist your journey. Always prioritize road safety when walking or waiting at bus stops.": "ट्रांज़िट डेटा आपकी यात्रा में सहायता के लिए है। पैदल चलते समय या बस स्टॉप पर प्रतीक्षा करते समय हमेशा सड़क सुरक्षा को प्राथमिकता दें।",
        "Do not interact with the mobile screen while the vehicle is in motion.": "वाहन चलते समय मोबाइल स्क्रीन का उपयोग न करें।",
        "Live Broadcast:": "लाइव प्रसारण:",
        "Drivers must ensure live GPS broadcast is started when beginning active trips and stopped upon route completion.": "ड्राइवरों को यह सुनिश्चित करना होगा कि सक्रिय यात्रा शुरू करते समय लाइव GPS प्रसारण चालू हो और रूट पूरा होने पर बंद किया जाए।",
        "Last updated: August 2026 · GetGo Transit Network": "अंतिम अपडेट: अगस्त 2026 · GetGo ट्रांज़िट नेटवर्क",
        "I Understand": "मैं समझता/समझती हूँ",
        "Your privacy is our priority. Here is how your data is handled:": "आपकी गोपनीयता हमारी प्राथमिकता है। यहाँ बताया गया है कि आपका डेटा कैसे संभाला जाता है:",
        "Location Data:": "लोकेशन डेटा:",
        "Commuter GPS coordinates are only used locally in your browser to display nearby bus stops and calculate walking distances.": "यात्री GPS निर्देशांक केवल आपके ब्राउज़र में नज़दीकी बस स्टॉप दिखाने और पैदल दूरी की गणना के लिए उपयोग किए जाते हैं।",
        "Driver Broadcasts:": "ड्राइवर प्रसारण:",
        "Live bus coordinates are broadcasted anonymously to the transit grid during active trips only.": "लाइव बस निर्देशांक केवल सक्रिय यात्राओं के दौरान ही ट्रांज़िट नेटवर्क पर प्रसारित किए जाते हैं।",
        "Account Info:": "खाता जानकारी:",
        "Your mobile number is used strictly for authentication and safety alerts. We never sell your personal information.": "आपका मोबाइल नंबर केवल सत्यापन और सुरक्षा अलर्ट के लिए उपयोग होता है। हम आपकी व्यक्तिगत जानकारी कभी नहीं बेचते।",
        "All preferences can be configured via the \"Manage Consent\" panel.": "सभी प्राथमिकताएँ \"सहमति प्रबंधन\" पैनल से सेट की जा सकती हैं।",
        "Driver location data is transmitted to live passenger feeds only during verified active route shifts.": "ड्राइवर लोकेशन डेटा केवल सत्यापित सक्रिय रूट शिफ्ट के दौरान ही लाइव यात्री फ़ीड पर भेजा जाता है।",
        "You are running GetGo v2.0.79 (Latest version)": "आप GetGo v2.0.79 (नवीनतम संस्करण) चला रहे हैं",
        "You are running GetGo Driver v2.0.79 (Latest version)": "आप GetGo ड्राइवर v2.0.79 (नवीनतम संस्करण) चला रहे हैं",
        "Are you sure you want to delete your account? All saved preferences and ride history will be permanently cleared.": "क्या आप वाकई अपना खाता हटाना चाहते हैं? सभी सहेजी गई प्राथमिकताएँ और यात्रा इतिहास स्थायी रूप से मिटा दिए जाएंगे।",
        "Are you sure you want to delete your driver account? All saved shift telemetry and preferences will be permanently cleared.": "क्या आप वाकई अपना ड्राइवर खाता हटाना चाहते हैं? सभी सहेजे गए शिफ्ट डेटा और प्राथमिकताएँ स्थायी रूप से मिटा दी जाएंगी।",
        "Account data cleared successfully. Redirecting...": "खाता डेटा सफलतापूर्वक साफ़ किया गया। आगे ले जाया जा रहा है...",
        "Driver account data cleared. Redirecting...": "ड्राइवर खाता डेटा साफ़ किया गया। आगे ले जाया जा रहा है..."
    };

    // Regex-based dynamic string translators
    const HI_PATTERNS = [
        [/^Verification code sent to \+91 (.+)$/, (_, p) => `+91 ${p} पर सत्यापन कोड भेजा गया`],
        [/^Code sent to \+91 (.+)$/, (_, p) => `+91 ${p} पर कोड भेजा गया`],
        [/^Active: (.+)$/, (_, id) => `सक्रिय: ${id}`],
        [/^Trip started for (.+)$/, (_, id) => `${id} के लिए यात्रा शुरू हुई`],
        [/^Are you sure you want to end the trip for (.+)\?$/, (_, id) => `क्या आप वाकई ${id} की यात्रा समाप्त करना चाहते हैं?`],
        [/^GPS Error: (.+)$/, (_, msg) => `GPS त्रुटि: ${msg}`],
        [/^Location pushed\. Lat: ([^,]+), Lon: (.+)$/, (_, lat, lon) => `लोकेशन भेजी गई। अक्षांश: ${lat}, देशांतर: ${lon}`],
        [/^Push failed: (.+)$/, (_, msg) => `भेजना विफल: ${msg}`],
        [/^Active bus detected: (.+)$/, (_, id) => `सक्रिय बस मिली: ${id}`],
        [/^Trip ended: (.+)$/, (_, id) => `यात्रा समाप्त हुई: ${id}`],
        [/^Trip ended for bus (.+)$/, (_, id) => `बस ${id} की यात्रा समाप्त हुई`],
        [/^Showing route path: (.+)$/, (_, name) => `रूट मार्ग दिखाया जा रहा है: ${name}`],
        [/^No live bus found active for (.+)$/, (_, name) => `${name} के लिए कोई लाइव बस सक्रिय नहीं मिली`],
        [/^Tracking bus: ([^\s(]+)\s*\((.+)\)$/, (_, id, detail) => `बस ट्रैक हो रही है: ${id} (${detail})`],
        [/^Active bus \(([^)]+)\) has already passed (.+)$/, (_, id, stop) => `सक्रिय बस (${id}) ${stop} से आगे निकल चुकी है`],
        [/^Language set to (.+)$/, (_, label) => `भाषा ${label} पर सेट की गई`],
        [/^Upload failed: (.+)$/, (_, msg) => `अपलोड विफल: ${msg}`],
        [/^Upload network error: (.+)$/, (_, msg) => `अपलोड नेटवर्क त्रुटि: ${msg}`],
        [/^Network error: (.+)$/, (_, msg) => `नेटवर्क त्रुटि: ${msg}`],
        [/^(.+) preference saved$/, (_, pref) => `${pref} प्राथमिकता सहेजी गई`],
        [/^Hello ([^,]+), I am GoBuddy\. How can I help you navigate Indore transit today\?$/, (_, name) => `नमस्ते ${name}, मैं GoBuddy हूँ। आज इंदौर ट्रांज़िट में आपकी क्या मदद कर सकता हूँ?`],
        [/^Hello ([^,]+), I am GoBuddy\. How can I assist you with your driver operations today\?$/, (_, name) => `नमस्ते ${name}, मैं GoBuddy हूँ। आज आपके ड्राइवर संचालन में मैं कैसे मदद कर सकता हूँ?`],
        [/^Destination: (.+)$/, (_, d) => `गंतव्य: ${d}`],
        [/^Stop: (.+)$/, (_, s) => `स्टॉप: ${s}`],
        [/^Stop (\d+):$/, (_, n) => `स्टॉप ${n}:`],
        [/^(\d+)\s*min away$/, (_, m) => `${m} मिनट दूर`],
        [/^(\d+)\s*min$/, (_, m) => `${m} मिनट`],
        [/^(\d+)\s*stops? away$/, (_, n) => `${n} स्टॉप दूर`],
        [/^(\d+)\s*stops?$/, (_, n) => `${n} स्टॉप`],
        [/^To (.+)$/, (_, place) => `${place} की ओर`]
    ];

    const ATTRS = ["placeholder", "title", "aria-label", "alt"];
    const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE"]);

    const originalTextMap = new WeakMap();
    const originalAttrMap = new WeakMap();
    let originalDocTitle = null;
    let observer = null;
    let isApplying = false;

    function normalizeKey(str) {
        return String(str).replace(/\s+/g, " ").trim();
    }

    function getLanguage() {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored === "hi" ? "hi" : "en";
    }

    function translateText(raw, targetLang = getLanguage()) {
        if (raw == null) return raw;
        const str = String(raw);
        if (targetLang !== "hi") return str;

        const key = normalizeKey(str);
        if (!key) return str;

        let translated = HI_DICT[key];
        if (!translated) {
            for (const [regex, formatter] of HI_PATTERNS) {
                const match = key.match(regex);
                if (match) {
                    translated = formatter(...match);
                    break;
                }
            }
        }
        if (!translated) return str;

        const leading = str.match(/^\s*/)[0];
        const trailing = str.match(/\s*$/)[0];
        return `${leading}${translated}${trailing}`;
    }

    function shouldSkipNode(node) {
        let el = node.nodeType === 1 ? node : node.parentElement;
        while (el) {
            if (SKIP_TAGS.has(el.tagName)) return true;
            if (el.hasAttribute("data-no-translate") || el.classList.contains("no-translate")) return true;
            el = el.parentElement;
        }
        return false;
    }

    function processTextNode(node, lang) {
        if (!node || node.nodeType !== 3 || shouldSkipNode(node)) return;
        const current = node.nodeValue;
        if (!current || !current.trim()) return;

        if (!originalTextMap.has(node)) {
            originalTextMap.set(node, current);
        }

        const original = originalTextMap.get(node);
        // If JS replaced the text dynamically with a new English string, refresh our English baseline
        const expectedHi = translateText(original, "hi");
        if (current !== original && current !== expectedHi) {
            originalTextMap.set(node, current);
        }

        const baseEnglish = originalTextMap.get(node);
        const nextValue = lang === "hi" ? translateText(baseEnglish, "hi") : baseEnglish;
        if (node.nodeValue !== nextValue) {
            node.nodeValue = nextValue;
        }
    }

    function processAttributes(el, lang) {
        if (!el || el.nodeType !== 1 || shouldSkipNode(el)) return;
        let saved = originalAttrMap.get(el);
        if (!saved) {
            saved = {};
            originalAttrMap.set(el, saved);
        }

        for (const attr of ATTRS) {
            if (!el.hasAttribute(attr)) continue;
            const current = el.getAttribute(attr);
            if (!(attr in saved)) {
                saved[attr] = current;
            } else {
                const expectedHi = translateText(saved[attr], "hi");
                if (current !== saved[attr] && current !== expectedHi) {
                    saved[attr] = current;
                }
            }
            const nextVal = lang === "hi" ? translateText(saved[attr], "hi") : saved[attr];
            if (current !== nextVal) {
                el.setAttribute(attr, nextVal);
            }
        }
    }

    function walkAndTranslate(root, lang) {
        if (!root) return;
        if (root.nodeType === 3) {
            processTextNode(root, lang);
            return;
        }
        if (root.nodeType === 1) {
            processAttributes(root, lang);
        }
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
        let current = walker.nextNode();
        while (current) {
            if (current.nodeType === 3) {
                processTextNode(current, lang);
            } else if (current.nodeType === 1) {
                processAttributes(current, lang);
            }
            current = walker.nextNode();
        }
    }

    function updateToggleButtons(lang) {
        document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
            const labelEl = btn.querySelector("[data-lang-toggle-label]") || btn;
            labelEl.textContent = lang === "hi" ? "EN" : "हिं";
            btn.setAttribute("title", lang === "hi" ? "Switch to English" : "हिन्दी में बदलें");
            btn.setAttribute("aria-pressed", lang === "hi" ? "true" : "false");
        });
    }

    function applyLanguage(lang = getLanguage()) {
        const target = lang === "hi" ? "hi" : "en";
        isApplying = true;
        try {
            if (originalDocTitle === null) {
                originalDocTitle = document.title;
            }
            document.documentElement.lang = target;
            document.title = target === "hi" ? translateText(originalDocTitle, "hi") : originalDocTitle;
            if (document.body) {
                walkAndTranslate(document.body, target);
            }
            updateToggleButtons(target);
        } finally {
            isApplying = false;
        }
    }

    function setLanguage(code, silent = false) {
        const normalized = code === "hi" ? "hi" : "en";
        localStorage.setItem(STORAGE_KEY, normalized);
        applyLanguage(normalized);
        window.dispatchEvent(new CustomEvent("getgo:languagechange", { detail: { language: normalized, silent } }));
        return normalized;
    }

    function toggleLanguage() {
        const next = getLanguage() === "hi" ? "en" : "hi";
        setLanguage(next, false);
        if (typeof window.showToast === "function") {
            const msg = next === "hi" ? "भाषा हिन्दी पर सेट की गई" : "Language set to English";
            window.showToast(msg, "success");
        }
        return next;
    }

    // Translate browser confirm() / alert() dialogs automatically when Hindi is active
    const nativeConfirm = window.confirm.bind(window);
    window.confirm = function (message) {
        return nativeConfirm(translateText(message, getLanguage()));
    };
    const nativeAlert = window.alert.bind(window);
    window.alert = function (message) {
        return nativeAlert(translateText(message, getLanguage()));
    };

    function startObserver() {
        if (observer || !document.body) return;
        observer = new MutationObserver((mutations) => {
            if (isApplying || getLanguage() !== "hi") return;
            isApplying = true;
            try {
                for (const m of mutations) {
                    if (m.type === "characterData") {
                        processTextNode(m.target, "hi");
                    } else if (m.type === "attributes" && ATTRS.includes(m.attributeName)) {
                        processAttributes(m.target, "hi");
                    } else if (m.type === "childList") {
                        m.addedNodes.forEach((n) => walkAndTranslate(n, "hi"));
                    }
                }
            } finally {
                isApplying = false;
            }
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ATTRS
        });
    }

    function init() {
        applyLanguage(getLanguage());
        startObserver();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

    window.getGoTranslate = {
        getLanguage,
        setLanguage,
        toggleLanguage,
        applyLanguage,
        translateText,
        t: translateText,
        HI_DICT
    };
    window.toggleAppLanguage = toggleLanguage;
})();
