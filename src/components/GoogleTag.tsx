import { GA_MEASUREMENT_ID } from "@/lib/analytics";

// Google tag. The queue exists from the first line of <head>, so nothing sent
// before gtag.js arrives is lost: page views and clicks wait in dataLayer. The
// 150 KB script itself starts after the page has loaded (or at the visitor's
// first tap or scroll), so it no longer competes with the page on phones.
export default function GoogleTag() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');
(function(){var d=false,ev=['pointerdown','keydown','scroll'];
function go(){if(d)return;d=true;ev.forEach(function(e){removeEventListener(e,go)});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';document.head.appendChild(s);}
ev.forEach(function(e){addEventListener(e,go,{passive:true})});
function later(){setTimeout(go,1500)}
if(document.readyState==='complete')later();else addEventListener('load',later);})();`,
      }}
    />
  );
}
