<template>
  <h1>{{ t('set_title') }}</h1>
  <p class="lede">{{ t('set_body') }}</p>
  <div class="card">
    <h3>{{ t('set_lang_t') }}</h3>
    <p>{{ t('set_lang_p') }}</p>
    <div class="selwrap">
      <select :value="state.lang" @change="setLang($event.target.value)" aria-label="Language">
        <option value="en">{{ t('set_en_name') }}</option>
        <option value="tr">{{ t('set_tr_name') }}</option>
      </select>
    </div>
    <p class="notice">{{ t('set_current') }}: {{ currentName }} · {{ t('set_locale') }}: {{ detectedLocale }}</p>
    <p class="notice">{{ t('set_saved') }}</p>
  </div>
  <div class="card" style="margin-top:14px">
    <h3>{{ t('set_theme_t') }}</h3>
    <p>{{ t('set_theme_p') }}</p>
    <div class="selwrap">
      <select :value="state.theme" @change="setTheme($event.target.value)" aria-label="Theme">
        <option value="light">{{ t('theme_light') }}</option>
        <option value="dark">{{ t('theme_dark') }}</option>
        <option value="paper">{{ t('theme_paper') }}</option>
      </select>
    </div>
    <p class="notice">{{ t('theme_light_p') }} {{ t('theme_dark_p') }} {{ t('theme_paper_p') }}</p>
    <p class="notice">{{ t('theme_current') }}: {{ currentTheme }}</p>
    <p class="notice">{{ t('set_saved') }}</p>
  </div>
  <figure class="shot">
    <img src="/images/settings.png" :alt="t('shot_settings')" loading="lazy">
    <figcaption>{{ t('shot_settings') }}</figcaption>
  </figure>
</template>
<script>
import { computed } from 'vue'
import { state, t, setLang, setTheme } from '../i18n'
export default {
  name: 'SettingsPage',
  setup() {
    const detectedLocale = computed(function () {
      const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']
      return list[0]
    })
    const currentName = computed(function () { return state.lang === 'tr' ? t('set_tr_name') : t('set_en_name') })
    const currentTheme = computed(function () {
      if (state.theme === 'light') return t('theme_light')
      if (state.theme === 'paper') return t('theme_paper')
      return t('theme_dark')
    })
    return { state, t, setLang, setTheme, detectedLocale, currentName, currentTheme }
  }
}
</script>
