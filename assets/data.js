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
// paste your relay's https address here (see assets/relay-worker.js)
const RELAY = '';
const STATIONS = `Electronic Space Music GTHB|https://eagle.streemlion.com/proxy/journeys/stream http://eagle.streemlion.com:4580/stream
JOHN WICK's MATRIX|http://stream.friskyradio.com/frisky_mp3_hi
CHILLTRAX - Second Life 1|https://streamssl.chilltrax.com/; https://streamssl.chilltrax.com/stream?sid=1
ITALO EURO DISCO|https://live.mixx.one/listen/mixxone-italo-disco/mixxone-italo-disco-128.mp3
Experimental Music|http://sfsound.org:8000/stream?sid=1 http://sfsound.org:8000/; http://sfsound.org:8000/listen.pls?sid=1
Ambient Sounds 1|http://philae.shoutca.st:9019/;stream/1
Ambient Sounds 2|http://radio.stereoscenic.com/ama-h
Cinematic Soundtracks 1|http://hi5.streamingsoundtracks.com/; http://hi5.streamingsoundtracks.com
Cinematic Soundtracks 2|http://kathy.torontocast.com:1820/stream
Disney Fantasy|https://stream1-epic-classical.radiohost.de/classical-fairy-tales
Disney Christmas Music|https://cheetah.streemlion.com/Channel3?1615926817871
Disney Park Music|https://cheetah.streemlion.com/Channel4?1615926845198
CHRISTMAS ONE|http://ingest2.cdnstream1.com:7080/b55667_128mp3
CHRISTMAS TWO|http://51.255.235.165:5192/stream?sid=1 http://51.255.235.165:5192/; http://51.255.235.165:5192/listen.pls?sid=1
Johann Sebastian Bach|https://stream.klassikradio.de/purebach/mp3-128/radiode/
Wolfgang Amadeus Mozart|http://onair15.xdevel.com:7064/; http://onair15.xdevel.com:7064
Ludvig Van Beethoven|http://mygen.ddns.net:8000/Beethoven85
Classical Music - Venice|http://5.196.98.235:80/stream1
Baroque Music|http://wshu.streamguys.org/wshu-baroque
EMO 2 METAL|http://151.80.43.143:8040/_autodj.mp3
METAL ONE|http://s3.myradiostream.com:4198/stream
METAL TWO CHRISTROCK|http://mediacp.theblast.fm:8004/128
Shoegaze & Dream POP|http://radio.streemlion.com:4400/stream
ROCK ALT PSYCHEDELIC|http://www.partyviberadio.com:8032/stream?sid=3 http://www.partyviberadio.com:8032/; http://www.partyviberadio.com:8032/listen.pls?sid=3&t=.pls
@MelaniaTrump RADIO|http://cast.streams.ovh:12067/autodj
Classic Rock ONE|http://144.217.158.59:5000/stream?sid=1 http://144.217.158.59:5000/; http://144.217.158.59:5000/listen.pls?sid=1
Classic Rock TWO|http://listen.uturnradio.com/classic_rock http://listen-us.uturnradio.com:80/classic_rock http://www.uturnradio.com/media/classic_rock.m3u
80's ~ 90's   H I T S|http://listen.bee.radio:80/classics
ROCK OLDIES 60's ~ 80's|http://mscp4.live-streams.nl:8140/flac.ogg
50's HITS|http://quincy.torontocast.com:2940/stream
50's Dreamboat & Petticoats|https://antares.dribbcast.com/proxy/s8100/stream
Easy Listening|http://radio.anim8.gr:1110/stream
Easy Listening Moody|http://radio.anim8.gr:2120/stream
BLUES ROCK|http://play.streams.gr:22015/stream
Rhythm & Blues|http://login.webinternetradio.com:1080/stream
M O T O W N|http://airspectrum.cdnstream1.com:8024/1302_192
J A Z Z|https://west-aac-64.streamthejazzgroove.com/stream
S M O O T H   J A Z Z|http://stream2.hippynet.co.uk:8226/stream
KPOP - 케이팝|http://e79.kr:80/ballad
Japan POP - ジェイポップ|http://jpopsuki.fm:8000/autodj
China POP - 中文流行音樂|https://lhttp.qtfm.cn/live/4921/64k.mp3
Russian POP - Русские Песни|https://listen.rusongs.ru/ru-aac-64
Traditional Country Music|https://www.tuneintoradio1.com:8050/radio.mp3
NEW Country Music|http://94.23.67.172:9475/stream?sid=1 http://94.23.67.172:9475/; http://94.23.67.172:9475/listen.pls?sid=1
ECLECTIC 24 - KCRW 89.9 FM|https://streams.kcrw.com/kcrw_mp3
KXLU 88.9 FM - LMU|http://www.ednixon.com:8120/stream
KPCC 89.3 NPR|https://live.amperwave.net/direct/southerncalipr-kpccfmmp3-imc
SEATTLE 99.9 The Rock|https://live.amperwave.net/direct/audacy-kiswfmaac-imc
1940's Radio Station|http://solid2.streamupsolutions.com:24929/stream?sid=1 http://solid2.streamupsolutions.com:24929/; http://solid2.streamupsolutions.com:24929/listen.pls?sid=1
LiveIreland Radio|https://lynx.prostreaming.net/stream/liveireland/stream http://192.111.140.11:8058/stream https://lynx.prostreaming.net/stream/liveireland/stream.pls`.split('\n').map(l=>l.split('|'));
