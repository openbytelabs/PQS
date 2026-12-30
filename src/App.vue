<template>
  <div class="app">
    <header class="topbar-wrap" :class="{ scrolled: isScrolled, open: menuOpen }">
      <div class="topbar">
        <div class="topbar-row">
          <router-link to="/overview" class="brand" @click="closeMenu"><b>PQS</b></router-link>
          <button
            type="button"
            class="navtoggle"
            :aria-expanded="menuOpen ? 'true' : 'false'"
            aria-controls="main-nav"
            aria-label="Menu"
            @click="toggleMenu"
          >
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
          </button>
        </div>
        <nav id="main-nav" class="topnav desktop-nav">
          <router-link
            v-for="item in navItems"
            :key="item.page"
            :to="'/' + item.page"
            :class="{ on: currentPage === item.page }"
          >
            <span>{{ t(item.key) }}</span>
          </router-link>
        </nav>
        <transition name="navdrop">
          <nav v-if="menuOpen" id="mobile-nav" class="topnav mobile-nav">
            <router-link
              v-for="(item, idx) in navItems"
              :key="item.page"
              :to="'/' + item.page"
              :class="{ on: currentPage === item.page }"
              :style="{ transitionDelay: (idx * 35) + 'ms' }"
              @click="closeMenu"
            >
              <span>{{ t(item.key) }}</span>
            </router-link>
          </nav>
        </transition>
      </div>
    </header>
    <transition name="fade">
      <div v-if="menuOpen" class="navbackdrop" @click="closeMenu"></div>
    </transition>
    <main>
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <div :key="state.lang + ':' + currentPage">
            <component :is="Component" />
          </div>
        </transition>
      </router-view>
    </main>
    <footer class="foot">
      <span><b>PQS</b></span>
      <span>{{ t('footer') }}</span>
    </footer>
  </div>
</template>
<script>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { state, t } from './i18n'
export default {
  name: 'App',
  setup() {
    const route = useRoute()
    const menuOpen = ref(false)
    const isScrolled = ref(false)
    const navItems = [
      { page: 'overview', key: 'nav_home' },
      { page: 'how', key: 'nav_how' },
      { page: 'manifesto', key: 'nav_manifesto' },
      { page: 'settings', key: 'nav_settings' }
    ]
    const currentPage = computed(function () { return route.name || 'overview' })
    function setMeta(selector, attr, value) {
      const el = document.querySelector(selector)
      if (el) el.setAttribute(attr, value)
    }
    function syncSeo() {
      const page = currentPage.value
      const titleKey = 'seo_' + page + '_t'
      const descKey = 'seo_' + page + '_d'
      const title = t(titleKey)
      const desc = t(descKey)
      document.title = title
      document.documentElement.lang = state.lang
      setMeta('meta[name="description"]', 'content', desc)
      setMeta('meta[property="og:title"]', 'content', title)
      setMeta('meta[property="og:description"]', 'content', desc)
      setMeta('meta[property="og:locale"]', 'content', state.lang === 'tr' ? 'tr_TR' : 'en_US')
      setMeta('meta[name="twitter:title"]', 'content', title)
      setMeta('meta[name="twitter:description"]', 'content', desc)
      const canonical = document.querySelector('link[rel="canonical"]')
      if (canonical && window.location && window.location.origin !== 'null') {
        canonical.setAttribute('href', window.location.origin + window.location.pathname)
      }
    }
    function toggleMenu() { menuOpen.value = !menuOpen.value }
    function closeMenu() { menuOpen.value = false }
    function onKeydown(e) {
      if (e.key === 'Escape' && menuOpen.value) closeMenu()
    }
    function onScroll() {
      isScrolled.value = window.scrollY > 12
    }
    function onResize() {
      if (window.innerWidth > 760 && menuOpen.value) closeMenu()
    }
    watch(function () { return route.fullPath }, function () {
      closeMenu()
      syncSeo()
    })
    watch(function () { return state.lang }, syncSeo)
    onMounted(function () {
      syncSeo()
      window.addEventListener('keydown', onKeydown)
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onResize, { passive: true })
      onScroll()
    })
    onBeforeUnmount(function () {
      window.removeEventListener('keydown', onKeydown)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    })
    return { state, t, navItems, currentPage, menuOpen, isScrolled, toggleMenu, closeMenu }
  }
}
</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Serif:wght@400;600&display=swap');
:root{--bg:#111010;--bg2:#1a1a1a;--bg3:#222;--card:#1a1919;--navbg:rgba(26,25,25,.82);--hover:#232323;--input:#1d1c1c;--txt:#e0e0e0;--txt2:#aaa;--mut:#777;--bd:rgba(255,255,255,.08);--acc:#a8c7fa;--acc2:#c4d9fd;--accsoft:rgba(168,199,250,.12);--ok:#22c55e;--warn:#f59e0b;--warnbg:rgba(245,158,11,.08);--warntx:#fcd34d;--pritx:#111010;--sh:0 2px 8px rgba(0,0,0,.3);--shnav:0 10px 30px rgba(0,0,0,.38)}
html[data-theme="light"]{--bg:#f4f4f2;--bg2:#ffffff;--bg3:#e8e8e4;--card:#ffffff;--navbg:rgba(255,255,255,.84);--hover:#eeeeea;--input:#f0f0ec;--txt:#1a1a18;--txt2:#55554e;--mut:#8a8a82;--bd:rgba(0,0,0,.1);--acc:#2f6fd0;--acc2:#5b8fe0;--accsoft:rgba(47,111,208,.1);--ok:#15803d;--warn:#b45309;--warnbg:rgba(245,158,11,.12);--warntx:#92400e;--pritx:#ffffff;--sh:0 2px 8px rgba(0,0,0,.08);--shnav:0 10px 28px rgba(0,0,0,.08)}
html[data-theme="paper"]{--bg:#f3ecdd;--bg2:#faf4e6;--bg3:#e9ddc6;--card:#fdf8ec;--navbg:rgba(250,244,230,.86);--hover:#f0e6d2;--input:#f6eeda;--txt:#33291a;--txt2:#6d5f49;--mut:#9c8a6d;--bd:rgba(80,60,30,.16);--acc:#a85f12;--acc2:#c47a2a;--accsoft:rgba(168,95,18,.11);--ok:#3d7a2e;--warn:#a85f12;--warnbg:rgba(217,164,65,.16);--warntx:#7c4a08;--pritx:#ffffff;--sh:0 2px 8px rgba(80,60,30,.1);--shnav:0 10px 28px rgba(80,60,30,.12)}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--bg);color:var(--txt);font-family:'IBM Plex Sans',system-ui,sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;-webkit-text-size-adjust:100%}
a{color:var(--acc);text-decoration:none;-webkit-tap-highlight-color:transparent}
button,select{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.app{min-height:100vh;min-height:100svh;display:flex;flex-direction:column}
.topbar-wrap{position:sticky;top:0;z-index:30;padding:12px max(18px,env(safe-area-inset-right)) 0 max(18px,env(safe-area-inset-left));padding-top:max(12px,env(safe-area-inset-top));transition:padding .24s cubic-bezier(.22,1,.36,1)}
.topbar{max-width:880px;margin:0 auto;background:var(--navbg);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--bd);border-radius:16px;display:flex;align-items:center;gap:14px;padding:8px 10px 8px 16px;box-shadow:var(--sh);transition:box-shadow .24s ease,border-color .24s ease,background-color .24s ease,transform .24s cubic-bezier(.22,1,.36,1)}
.topbar-wrap.scrolled .topbar{box-shadow:var(--shnav)}
.topbar-row{display:flex;align-items:center;justify-content:space-between}
.brand{display:inline-flex;align-items:center;color:var(--txt);min-height:36px;padding:2px 4px 2px 0;transition:opacity .18s ease}
.brand:hover{opacity:.88}
.brand b{font-size:21px;font-weight:600;letter-spacing:-.6px;color:var(--txt);line-height:1}
.navtoggle{display:none;flex-direction:column;justify-content:center;align-items:center;gap:5px;width:42px;height:42px;border:1px solid var(--bd);border-radius:11px;background:var(--input);color:var(--txt);cursor:pointer;padding:0;flex-shrink:0;transition:background-color .18s ease,border-color .18s ease,transform .18s ease}
.navtoggle:active{transform:scale(.94)}
.navtoggle:hover{background:var(--hover)}
.navtoggle .bar{display:block;width:18px;height:1.8px;border-radius:2px;background:currentColor;transform-origin:center;transition:transform .26s cubic-bezier(.22,1,.36,1),opacity .18s ease,width .22s ease}
.navtoggle .bar:nth-child(2){width:13px;align-self:center}
.topbar-wrap.open .navtoggle{background:var(--hover);border-color:var(--acc)}
.topbar-wrap.open .navtoggle .bar:nth-child(1){transform:translateY(6.8px) rotate(45deg)}
.topbar-wrap.open .navtoggle .bar:nth-child(2){opacity:0;transform:scaleX(.2)}
.topbar-wrap.open .navtoggle .bar:nth-child(3){transform:translateY(-6.8px) rotate(-45deg)}
.navbackdrop{display:none}
.desktop-nav{display:flex;gap:4px;margin-left:auto;align-items:center}
.mobile-nav{display:none}
.desktop-nav a{position:relative;padding:8px 14px;border-radius:11px;color:var(--txt2);font-size:14px;font-weight:400;transition:color .18s ease,background-color .18s ease,transform .18s ease;overflow:hidden}
.desktop-nav a::after{content:'';position:absolute;left:14px;right:14px;bottom:5px;height:2px;border-radius:2px;background:var(--acc);transform:scaleX(0);transform-origin:center;transition:transform .24s cubic-bezier(.22,1,.36,1)}
.desktop-nav a:hover{background:var(--hover);color:var(--txt);transform:translateY(-1px)}
.desktop-nav a.on{background:var(--accsoft);color:var(--acc);font-weight:500}
.desktop-nav a.on::after{transform:scaleX(1)}
.fade-enter-active,.fade-leave-active{transition:opacity .2s ease}
.fade-enter-from,.fade-leave-to{opacity:0}
.navdrop-enter-active,.navdrop-leave-active{transition:opacity .24s cubic-bezier(.22,1,.36,1),transform .26s cubic-bezier(.22,1,.36,1)}
.navdrop-enter-from,.navdrop-leave-to{opacity:0;transform:translateY(-8px) scale(.985)}
.navdrop-enter-active a,.navdrop-leave-active a{transition:opacity .22s ease,transform .24s cubic-bezier(.22,1,.36,1)}
.navdrop-enter-from a{opacity:0;transform:translateY(-6px)}
.page-enter-active,.page-leave-active{transition:opacity .2s ease,transform .22s cubic-bezier(.22,1,.36,1)}
.page-enter-from{opacity:0;transform:translateY(8px)}
.page-leave-to{opacity:0;transform:translateY(-4px)}
main{flex:1;width:100%;max-width:880px;margin:0 auto;padding:34px max(22px,env(safe-area-inset-right)) 60px max(22px,env(safe-area-inset-left))}
.foot{border-top:1px solid var(--bd);color:var(--mut);font-size:12.5px;padding:16px max(22px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(22px,env(safe-area-inset-left));display:flex;gap:14px;flex-wrap:wrap;justify-content:space-between}
.foot b{color:var(--acc);font-weight:500}
h1{font-family:'IBM Plex Serif',Georgia,serif;font-size:clamp(28px,5vw,40px);font-weight:300;letter-spacing:-.5px;line-height:1.2;margin-bottom:16px;overflow-wrap:break-word}
h2{font-family:'IBM Plex Serif',Georgia,serif;font-size:clamp(21px,3.2vw,24px);font-weight:400;line-height:1.3;margin-bottom:8px;overflow-wrap:break-word}
p{color:var(--txt2);overflow-wrap:break-word}
.lede{font-size:clamp(15.5px,2.2vw,17.5px);color:var(--txt2);max-width:680px;margin-bottom:22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:none;cursor:pointer;font-family:inherit;font-size:14.5px;border-radius:999px;padding:11px 22px;background:var(--bg3);color:var(--txt);text-align:center;transition:background-color .18s ease,transform .18s ease}
.btn:hover{background:var(--hover);transform:translateY(-1px)}
.btn:active{transform:translateY(0)}
.btn.pri{background:var(--acc);color:var(--pritx);font-weight:500}
.btn.pri:hover{background:var(--acc2)}
.card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:20px;box-shadow:var(--sh);margin-bottom:14px}
.card h3{font-size:16px;font-weight:500;color:var(--txt);margin-bottom:8px}
.card p{font-size:14.5px}
.shot{margin:24px 0 0;background:var(--card);border:1px solid var(--bd);border-radius:16px;overflow:hidden;box-shadow:var(--sh);transition:transform .28s cubic-bezier(.22,1,.36,1),box-shadow .28s ease}
.shot:hover{transform:translateY(-2px);box-shadow:var(--shnav)}
.shot img{display:block;width:100%;height:auto;background:var(--bg2)}
.shot figcaption{padding:11px 16px;font-size:13px;color:var(--txt2);border-top:1px solid var(--bd);line-height:1.45}
.shot-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:20px}
.shot-grid .shot{margin-top:0;display:flex;flex-direction:column}
.shot-grid .shot figcaption{flex:1}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));margin-top:18px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px;margin:26px 0}
.stat{border-top:2px solid var(--txt);padding:14px 2px}
.stat b{display:block;font-family:'IBM Plex Serif',Georgia,serif;font-size:22px;font-weight:600;color:var(--txt);margin-bottom:4px}
.stat span{font-size:13px;color:var(--mut)}
.chip{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:var(--input);border:1px solid var(--bd);border-radius:999px;color:var(--txt2);font-size:12.5px}
.chip.warn{color:var(--warn);border-color:rgba(245,158,11,.35)}
.chip.ok{color:var(--ok);border-color:rgba(34,197,94,.35)}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.section{margin-top:44px}
.section > p{max-width:680px;margin-bottom:6px}
.hero{padding:12px 0 6px}
.hero h1{max-width:680px}
.mock{max-width:620px;margin:30px 0 0;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:22px;box-shadow:var(--sh);overflow-wrap:break-word}
.mock .label{font-size:11.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.7px;margin-bottom:6px}
.mock .q{font-size:18px;color:var(--txt);margin-bottom:18px}
.mock .a{font-size:16px;color:var(--txt);margin-bottom:6px}
.mock .src{font-size:13.5px;color:var(--acc);margin-bottom:18px}
.warnbox{border:1px solid var(--warn);background:var(--warnbg);border-radius:12px;padding:12px 14px;font-size:14px;color:var(--warntx);overflow-wrap:break-word}
.warnbox b{font-weight:500}
.warnbox p{color:var(--warntx);font-size:13.5px;margin-top:2px}
.manline{padding:24px 4px;border-bottom:1px solid var(--bd)}
.manline:last-of-type{border-bottom:none}
.manline h3{font-family:'IBM Plex Serif',Georgia,serif;font-size:21px;font-weight:600;color:var(--txt);margin-bottom:6px}
.manline p{font-size:15.5px;max-width:620px}
.demotabs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}
.demotabs button{border:1px solid var(--bd);background:var(--input);color:var(--txt2);font-family:inherit;font-size:14px;padding:9px 17px;border-radius:999px;cursor:pointer}
.demotabs button:hover{color:var(--txt);background:var(--hover)}
.demotabs button.on{background:var(--acc);color:var(--pritx);font-weight:500;border-color:var(--acc)}
.demoout{font-size:15px;max-width:640px}
.step{padding:20px 4px;border-bottom:1px solid var(--bd)}
.step:last-child{border-bottom:none}
.step h3{font-size:18px;font-weight:500;margin-bottom:6px}
.step p{font-size:15px;max-width:640px}
.langcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:12px;margin:18px 0;max-width:560px}
.selwrap{max-width:340px;margin:16px 0 6px}
select{width:100%;background:var(--input);border:1px solid var(--bd);border-radius:12px;color:var(--txt);font-family:inherit;font-size:15px;padding:11px 14px;outline:none;cursor:pointer}
select:focus{border-color:var(--acc)}
.langcard{text-align:left;background:var(--input);border:1px solid var(--bd);border-radius:14px;padding:20px;cursor:pointer;font-family:inherit;color:var(--txt2)}
.langcard:hover{background:var(--hover)}
.langcard.on{border-color:var(--acc);color:var(--txt)}
.langcard b{display:block;font-size:20px;font-weight:500;color:var(--txt)}
.notice{font-size:13px;color:var(--mut);margin-top:12px}
.rows{margin-top:10px}
.rowitem{padding:18px 2px;border-bottom:1px solid var(--bd);max-width:680px}
.rowitem:first-child{padding-top:8px}
.rowitem h3{font-size:17px;font-weight:600;color:var(--txt);margin-bottom:5px}
.rowitem p{font-size:15px}
.bigline{font-size:17px;color:var(--txt2);max-width:680px;padding:10px 2px;border-bottom:1px solid var(--bd)}
.bigline b{color:var(--txt);font-family:'IBM Plex Serif',Georgia,serif;font-size:19px}
@media (max-width:760px){
.topbar-wrap{padding:8px max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));padding-top:max(8px,env(safe-area-inset-top))}
.topbar{display:block;padding:0;border-radius:14px;overflow:hidden}
.topbar-row{padding:8px 10px 8px 14px;min-height:58px}
.brand{min-height:42px}
.brand b{font-size:20px}
.navtoggle{display:inline-flex}
.navbackdrop{display:block;position:fixed;inset:0;z-index:25;background:rgba(0,0,0,.42);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.desktop-nav{display:none}
.mobile-nav{display:flex;flex-direction:column;gap:4px;padding:8px 10px 12px;border-top:1px solid var(--bd)}
.mobile-nav a{display:flex;align-items:center;min-height:46px;padding:10px 14px;border-radius:11px;font-size:15.5px;color:var(--txt2);transition:background-color .18s ease,color .18s ease,transform .18s ease}
.mobile-nav a:active{transform:scale(.99)}
.mobile-nav a:hover{background:var(--hover);color:var(--txt)}
.mobile-nav a.on{background:var(--accsoft);color:var(--acc);font-weight:500}
main{padding:24px max(16px,env(safe-area-inset-right)) 48px max(16px,env(safe-area-inset-left));max-width:none}
.btn{min-height:44px;padding:11px 20px}
.card{padding:16px;border-radius:12px}
.shot{border-radius:13px;margin-top:20px}
.shot figcaption{padding:10px 13px;font-size:12.5px}
.shot-grid{grid-template-columns:1fr;gap:12px}
.hero{padding-top:4px}
.mock{padding:18px;margin-top:24px;border-radius:14px}
.mock .q{font-size:17px}
.mock .a{font-size:15px}
.section{margin-top:34px}
.step{padding:16px 2px}
.manline{padding:18px 2px}
.manline h3{font-size:19px}
.bigline{font-size:16px}
.bigline b{font-size:18px}
.selwrap{max-width:none}
select{min-height:48px;font-size:16px;padding:12px 14px}
.foot{flex-direction:column;gap:4px;padding:14px max(16px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}
.row{gap:8px}
}
@media (max-width:480px){
.row .btn{flex:1 1 100%}
.demotabs button{flex:1 1 auto;text-align:center;min-height:42px}
.grid,.stats,.langcards{grid-template-columns:1fr}
}
@media (max-width:400px){
main{padding:20px max(14px,env(safe-area-inset-right)) 44px max(14px,env(safe-area-inset-left))}
.mock{padding:16px}
.card{padding:15px}
}
@media (prefers-reduced-motion:reduce){
*{transition-duration:.01ms !important;animation-duration:.01ms !important}
}
</style>
