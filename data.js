// Edit this file to change the site's words, links and radio stations.
const img = (file,id) => ({file:'images/'+file, url:'https://nebula.wsimg.com/'+id+'?AccessKeyId=D378DCCBFD31E6025D06&disposition=0&alloworigin=1'});
const SITE = [
{id:'home',title:'JOHNAVATAR',text:['Creator, inventor, serial entrepreneur. Gen-AI director: movie script in a week, AI avatar, AI video, AI code.','Artist, designer and app developer. EV AI/ML sensory and robotics R&D. 360/VR spatial cinema and Zillow 3D tours.','Production and post engineer for film, TV, YouTube, VOD, web and mobile (file and tape).','New book: “Speed of Thought” by Robert Moore, on Amazon KDP.','Pacific Palisades, CA 90402, USA'],
 images:[img('book.jpg','765d87103260c40c725938cb252f54cd')],
 links:[['Get “Speed of Thought”','https://www.amazon.com/dp/B0GWJBHYPX'],['YouTube','https://www.youtube.com/user/JohnAvatar'],['TikTok','https://www.tiktok.com/@johnavatarfourd'],['LinkedIn','https://www.linkedin.com/in/johnavatar/'],['PreLinkedIn (Raspberry Pi 3 streaming)','http://47.154.30.80/'],['Invest or donate with PayPal','https://www.paypal.me/JOHNAVATAR']]},
{id:'apps',title:'Apple apps',text:['Apps for iPhone, iPad, Apple Watch and Mac. Music, 3D, VR and more.'],
 images:[img('mibadge.jpg','102723f53c1f070b78e2d1dfde7eb077'),img('mibrain.jpg','e27424e2099e7673daf0f7a50ace0b8e')],
 links:[['All apps on the App Store','https://apps.apple.com/us/developer/john-avatar/id375690746'],['MiBADGE: QR business card','https://apps.apple.com/us/app/mibadge/id6738716124'],['MiBRAIN + Boost & Therapy','https://apps.apple.com/us/app/mibrain-boost-therapy/id6741597531'],['MiCreatine Tracker','https://apps.apple.com/us/app/micreatine-tracker-results/id6841288551']]},
{id:'merch',title:'Merch',text:['T-shirts, sweatshirts, coffee mugs and much more.'],images:[img('merch.jpg','54af2c80e28d2c8b693ea3ef8a1ba6db')],links:[['Shop at CafePress','https://www.cafepress.com/johnavatarcom']]},
{id:'radio',title:'MiRADIO',text:['My favorite internet radio stations. Stations marked ↗ use older http streams and open in a new tab.'],links:[]},
{id:'contact',title:'Contact',text:['You should hear back within 48–72 hours.'],links:[['Email JohnAvatar@JohnAvatar.com','mailto:JohnAvatar@JohnAvatar.com']]}
];
const STATIONS = `Bach - KlassikRadio.de|https://stream.klassikradio.de/purebach/mp3-128/radiode/
Disney 1, Main Street - DParkRadio|https://cheetah.streemlion.com/Channel3
Disney 2, Guest TV - DParkRadio|https://cheetah.streemlion.com/Channel4
Disney 3 - SubsonicRadio|http://horizons.subsonicradio.com:8000/requests.mp3
Beethoven|http://37.251.146.169:7200/stream
Mozart|http://37.251.146.169:8300/stream
Baroque - SundayBaroque|http://wshu.streamguys.org/wshu-baroque
Classical, Venice|http://5.196.98.235:80/stream1
KCRW Eclectic 24|https://kcrw.streamguys1.com/kcrw_192k_mp3_e24_internet_radio
KPCC 89.3|http://kpcclive1.publicradio.org/kpcclive
KXLU 88.9|http://www.ednixon.com:8120/stream
Seattle 106.9|https://18423.live.streamtheworld.com/KRWMFMAAC.aac
Smooth Jazz - 111radio Athens|http://cast.magicstreams.gr:9060/index.html;
JazzGroove|https://west-aac-64.streamthejazzgroove.com/stream
Blues Rock - ThePhoenixRadio|http://188.165.240.90:8442/stream/1/
Rhythm & Blues - BVHarmony|http://192.111.140.11:8272/stream
Motown - MotownMagicOldies|http://airspectrum.cdnstream1.com:8024/1302_192
20s 30s 40s - Cladrite Radio|https://ais-edge37-live365-dal02.cdnstream.com/a43564
50s Hits - Dreamboat & Petticoats|http://146.71.124.10:8100/stream
80s & 90s Hits|http://91.121.155.204:8048/stream
Rock Oldies 60s-80s|http://46.165.208.21:8313/;
Classic Rock - UTurn|http://listen.uturnradio.com/classic_rock
Classic Rock, Slovenia|http://stream.rockradio.si:9034/;stream/1
Rock Alt Psychedelic|http://94.130.242.5:8032/stream3
Metal|http://23.237.150.98:8512/;
Emo 2 Metal|http://151.80.43.143:8040/_autodj.mp3
Shoegaze & Dream Pop - DKFM|https://maggie.torontocast.com:8090/live.mp3
Wave 80s|http://maggie.torontocast.com:8068/stream
Italo Euro Disco|https://ruby.torontocast.com:1385/stream#.mp3
Giant Workout - Frisky Berlin|http://stream2.friskyradio.com:80/frisky_mp3_hi
NightRide EBSM|https://nightride.fm/stream/ebsm.m4a
Chilltrax|https://streamssl.chilltrax.com/index.html?sid=1
CineMix|https://kathy.torontocast.com:1825/stream
Cinematic - StreamingSoundtracks|http://www.streamingsoundtracks.com/ng-apps/web-player/24SevenPlayer.html
Space Music - JourneyScapes|http://eagle.streemlion.com:4580/stream
Ambient 1|http://philae.shoutca.st:9019/;stream/1
Ambient 2|http://radio.stereoscenic.com/ama-h
Experimental - sfSoundRadio|http://74.208.105.129:8000/;
Country, New|http://206.190.135.28:8055/autodj
Country, Traditional|http://s2.radio.co/s48275019e/listen
Easy Listening, Omarama NZ|http://5.135.154.72:13548/;
LiveIreland, Dublin|http://192.111.140.11:8058/stream
Japan Pop|http://audio.misproductions.com/japan48kaacp
China Pop|http://107.150.53.50:6065/stream/1/
K-Pop|https://streamer.radio.co/s06b196587/listen
Russian Pop|https://listen.rusongs.ru/ru-aac-64
Christmas, all year|http://bitsmitter.com:8006/hollyfm.ogg`.split('\n').map(l=>l.split('|'));
