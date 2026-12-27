// Edit this file to change the site's words, links and radio stations.
const img = (file,id) => ({file:'assets/images/'+file, url:'https://nebula.wsimg.com/'+id+'?AccessKeyId=D378DCCBFD31E6025D06&disposition=0&alloworigin=1'});
const SITE = [
{id:'home',title:'HOME',text:['Creator, inventor, serial entrepreneur. Gen-AI director: movie script in a week, AI avatar, AI video, AI code.','Artist, designer and app developer. EV AI/ML sensory and robotics R&D. 360/VR spatial cinema and Zillow 3D tours.','Production and post engineer for film, TV, YouTube, VOD, web and mobile (file and tape).','New book: “Speed of Thought” by Robert Moore, on Amazon KDP.','Try my apps and radio: #MiCREATINE creatine tracker, #MiCLOCK clock and weather, #MiNEWS daily brief and #MiRADIO internet radio.','Pacific Palisades, CA 90402, USA'],
 images:[img('book.jpg','765d87103260c40c725938cb252f54cd')],
 links:[['Get “Speed of Thought”','https://www.amazon.com/dp/B0GWJBHYPX'],['YouTube','https://www.youtube.com/user/JohnAvatar'],['TikTok','https://www.tiktok.com/@johnavatarfourd'],['LinkedIn','https://www.linkedin.com/in/johnavatar/'],['PreLinkedIn (Raspberry Pi 3 streaming)','http://47.154.30.80/'],['Invest or donate with PayPal','https://www.paypal.me/JOHNAVATAR']]},
{id:'apps',title:'Apple App',text:['Apps for iPhone, iPad, Apple Watch and Mac. Music, 3D, VR and more.'],
 images:[img('mibadge.jpg','102723f53c1f070b78e2d1dfde7eb077'),img('mibrain.jpg','e27424e2099e7673daf0f7a50ace0b8e')],
 links:[['MiCREATINE Tracker & Results','https://apps.apple.com/us/app/micreatine-tracker-results/id6841288551'],['MiCLOCK +WEATHER','https://apps.apple.com/us/app/miclock-weather-bedside-all/id1032999207'],['MiNEWS DAILY BRIEF','https://apps.apple.com/us/app/minews-daily-brief/id6747536810'],['ETWorldS: Drake Equation Calc','https://apps.apple.com/us/app/etworlds-drake-equation-calc/id6790626360'],['Abs Tracker','https://apps.apple.com/us/app/abs-tracker/id6757570184'],['MiBRAIN + BOOST & THERAPY','https://apps.apple.com/us/app/mibrain-boost-therapy/id6741597531'],['MiBADGE: QR business card','https://apps.apple.com/us/app/mibadge/id6738716124'],['openXCenabler Lesson 02','https://apps.apple.com/us/app/openxcenabler-lesson-02/id1598759167'],['SimpleGPSApp Lesson 01','https://apps.apple.com/us/app/simplegpsapp-lesson-01/id1596382413'],['MiLIGHT Panel Pro','https://apps.apple.com/us/app/milight-panel-pro/id1522606141'],['MiMUSIC player + AiDJ','https://apps.apple.com/us/app/mimusic-big-grfx-ai-landscape/id1022969308'],['MiWEBSITE Designer (Mac)','https://apps.apple.com/us/app/miwebsite-designer/id6758355886?mt=12'],['All apps on the App Store','https://apps.apple.com/us/developer/john-avatar/id375690746']]},
{id:'merch',title:'Merch',text:['T-shirts, sweatshirts, coffee mugs and much more.'],images:[img('merch.jpg','54af2c80e28d2c8b693ea3ef8a1ba6db')],links:[['Shop at CafePress','https://www.cafepress.com/johnavatarcom']]},
{id:'radio',title:'MiRADIO',text:['My favorite internet radio stations.'],links:[]},
{id:'contact',title:'Contact',text:['You should hear back within 48–72 hours.'],links:[['Email JohnAvatar@JohnAvatar.com','mailto:JohnAvatar@JohnAvatar.com']]}
];
const STATIONS = `Electronic Space Music - JourneyScapesRadio.com|http://eagle.streemlion.com:4580/stream
Johann Sebastian Bach - KlassikRadio.de|https://stream.klassikradio.de/purebach/mp3-128/radiode/
1 Disney Park Rides & Music - DParkRadio - Main Street|https://cheetah.streemlion.com/Channel3?1615926817871
Ludvig Van Beethoven|http://37.251.146.169:7200/stream
METAL METAL METAL METAL|http://23.237.150.98:8512/;
GIANT WORKOUT - FRISKY - Berlin, Germany|http://stream2.friskyradio.com:80/frisky_mp3_hi
80's ~ 90's HITS|http://91.121.155.204:8048/stream
BLUES ROCK - ThePhoenixRadio.com|http://188.165.240.90:8442/stream/1/
Second Life 2 - CineMix|https://kathy.torontocast.com:1825/stream
Second Life 1 - Chilltrax|https://streamssl.chilltrax.com/index.html?sid=1
Experimental Music - sfSondRadio sfsound.org|http://74.208.105.129:8000/;
3 Disney Park Rides & Music - SubsonicRadio.com|http://horizons.subsonicradio.com:8000/requests.mp3
M O T O W N - MotownMagicOldies.com|http://airspectrum.cdnstream1.com:8024/1302_192
50's HITS - Dreamboat & Petticoats|http://146.71.124.10:8100/stream
LiveIreland Radio Live from Dublin Ireland|http://192.111.140.11:8058/stream
Japan POP - ジェイポップ|http://audio.misproductions.com/japan48kaacp
2 Disney Park Rides & Music - DParkRadio - Guest TV|https://cheetah.streemlion.com/Channel4?1615926845198
SMOOTH JAZZ - 111radio.gr - ATHENS GREECE|http://cast.magicstreams.gr:9060/index.html;
ROCK OLDIES 60's ~ 80's|http://46.165.208.21:8313/;
John Wicks Matrix - NightRide.fm EBSM|https://nightride.fm/stream/ebsm.m4a
Shoegaze & Dream POP - DKFM Los Angeles|https://maggie.torontocast.com:8090/live.mp3
SEATTLE 106.9 FM|https://18423.live.streamtheworld.com/KRWMFMAAC.aac?dist=hubbard&source=hubbard-web&ttag=web
KPCC 89.3 NPR Pasadena City College|http://kpcclive1.publicradio.org/kpcclive
Baroque Music - SundayBaroque.org|http://wshu.streamguys.org/wshu-baroque
EMO 2 METAL|http://151.80.43.143:8040/_autodj.mp3
Ambient Sounds 2 - Meditate, Relax...|http://radio.stereoscenic.com/ama-h
ECLECTIC 24 - KCRW 89.9 FM Santa Monica College|http://kcrw.streamguys1.com/kcrw_192k_mp3_e24_internet_radio
Classic Rock - UTurn Radio|http://listen.uturnradio.com/classic_rock
CHRISTMAS MUSIC - All Year Around!|http://bitsmitter.com:8006/hollyfm.ogg?1615927897035
20's, 30's 40's Radio Station Cladrite Radio|https://ais-edge37-live365-dal02.cdnstream.com/a43564
Russian POP - Русские Песни - RuSongs.ru|https://listen.rusongs.ru/ru-aac-64
Easy Listening - Omarama, New Zealand|http://5.135.154.72:13548/;
Second Life 3 - Wave 80's|http://maggie.torontocast.com:8068/stream?type=http&nocache=22153
ITALO Euro Disco - RadioMaxItalo.com|https://ruby.torontocast.com:1385/stream#.mp3
NEW Country Music|http://206.190.135.28:8055/autodj
Cinematic Soundtracks - StreamingSoundtracks.com|http://www.streamingsoundtracks.com/ng-apps/web-player/24SevenPlayer.html
Wolfgang Amadeus Mozart|http://37.251.146.169:8300/stream
China POP - 中文流行音樂|http://107.150.53.50:6065/stream/1/
Classical Music - Venice Italy|http://5.196.98.235:80/stream1
ROCK ALT PSYCHEDELIC|http://94.130.242.5:8032/stream3
Rhythm & Blues - BVHarmonyRadio.com|http://192.111.140.11:8272/stream
Classic Rock, Slovenia Style! - rockradio.si|http://stream.rockradio.si:9034/;stream/1
Traditional Country Music - TexasCountryMusicRadio.org|http://s2.radio.co/s48275019e/listen
Ambient Sounds 1 - Meditate, Relax...|http://philae.shoutca.st:9019/;stream/1
J A Z Z - JazzGroove.org|https://west-aac-64.streamthejazzgroove.com/stream
KXLU 88.9 FM - LMU Loyola Marymount University|http://www.ednixon.com:8120/stream
KPOP - 케이팝|https://streamer.radio.co/s06b196587/listen`.split('\n').map(l=>l.split('|'));
