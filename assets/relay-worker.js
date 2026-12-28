// MiRADIO audio relay for Cloudflare Workers: passes http radio streams to your page over https.
// It only contacts the stations listed here; add the host:port of any new http station.
const HOSTS = new Set(["144.217.158.59:5000", "151.80.43.143:8040", "192.111.140.11:8058", "5.196.98.235:80", "51.255.235.165:5192", "94.23.67.172:9475", "airspectrum.cdnstream1.com:8024", "cast.streams.ovh:12067", "e79.kr:80", "eagle.streemlion.com:4580", "hi5.streamingsoundtracks.com", "ingest2.cdnstream1.com:7080", "jpopsuki.fm:8000", "kathy.torontocast.com:1820", "listen-us.uturnradio.com:80", "listen.bee.radio:80", "listen.uturnradio.com", "login.webinternetradio.com:1080", "mediacp.theblast.fm:8004", "mscp4.live-streams.nl:8140", "mygen.ddns.net:8000", "onair15.xdevel.com:7064", "philae.shoutca.st:9019", "play.streams.gr:22015", "quincy.torontocast.com:2940", "radio.anim8.gr:1110", "radio.anim8.gr:2120", "radio.stereoscenic.com", "radio.streemlion.com:4400", "s3.myradiostream.com:4198", "sfsound.org:8000", "solid2.streamupsolutions.com:24929", "stream.friskyradio.com", "stream2.hippynet.co.uk:8226", "wshu.streamguys.org", "www.ednixon.com:8120", "www.partyviberadio.com:8032", "www.uturnradio.com"]);

export default {
  async fetch(request) {
    let url;
    try { url = new URL(new URL(request.url).searchParams.get('url')); }
    catch (e) { return new Response('MiRADIO relay is running'); }
    const host = url.port ? url.host : url.hostname;
    if (url.protocol !== 'http:' || !(HOSTS.has(host) || HOSTS.has(host + ':80')))
      return new Response('Station not on the list', { status: 403 });
    const station = await fetch(url.href, { headers: { 'User-Agent': 'MiRADIO' }, signal: request.signal });
    return new Response(station.body, {
      status: station.status,
      headers: {
        'Content-Type': station.headers.get('content-type') || 'audio/mpeg',
        'Cache-Control': 'no-store'
      }
    });
  }
};
