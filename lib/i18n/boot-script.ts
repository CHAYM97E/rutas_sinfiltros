/**
 * Script que se ejecuta antes de pintar la página.
 *
 * Si el visitante eligió otro idioma (selector ES / EN) o, sin elección, su
 * navegador no coincide con el idioma de la página (español → español; otro
 * idioma → inglés), lo lleva a la misma página en su idioma.
 *
 * Los robots (Googlebot, Bingbot, OAI-SearchBot, Lighthouse…) no se
 * redirigen: así pueden rastrear e indexar las dos versiones por separado.
 */
import { LOCALE_STORAGE_KEY, type Locale } from "./config.ts"
import { EN_PREFIX, SECTION_ES_TO_EN } from "./routes.ts"

/** Agentes que no se redirigen nunca (buscadores, IA, vistas previas, auditorías). */
export const CRAWLER_USER_AGENT =
  /bot|crawl|spider|slurp|archiver|facebookexternalhit|embedly|preview|lighthouse|pagespeed|headlesschrome|google-inspectiontool|googleother|mediapartners|chatgpt|perplexity|claude|anthropic|bytespider|yandex|baidu|duckduck|semrush|ahrefs/i

export function localeBootScript(pageLocale: Locale): string {
  const esToEn = JSON.stringify(SECTION_ES_TO_EN)
  return `(function(){try{
var page=${JSON.stringify(pageLocale)},n=navigator,ua=n.userAgent||"";
if(n.webdriver||${CRAWLER_USER_AGENT.toString()}.test(ua))return;
var s=null;try{s=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)})}catch(e){}
var p=((n.languages&&n.languages[0])||n.language||"").toLowerCase().split(/[-_]/)[0];
var want=(s==="es"||s==="en")?s:(p==="es"?"es":"en");
if(want===page)return;
var m=${esToEn},r={},k;for(k in m)r[m[k]]=k;
var path=location.pathname.replace(/\\/{2,}/g,"/"),parts;
if(page==="en"){parts=path.slice(${EN_PREFIX.length}).split("/");if(r[parts[1]])parts[1]=r[parts[1]];path=parts.join("/")||"/";}
else{parts=path.split("/");if(m[parts[1]])parts[1]=m[parts[1]];path="${EN_PREFIX}"+parts.join("/");}
if(path.charAt(path.length-1)!=="/")path+="/";
document.documentElement.classList.add("rsf-locale-pending");
location.replace(path+location.search+location.hash);
}catch(e){}})()`.replace(/\n/g, "")
}
