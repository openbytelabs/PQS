<template>
  <h1>{{ t('man_title') }}</h1>
  <p class="lede">{{ t('man_body') }}</p>
  <div class="card">
    <div class="manline"><div><h3>{{ t('man1_t') }}</h3><p>{{ t('man1_p') }}</p></div></div>
    <div class="manline"><div><h3>{{ t('man2_t') }}</h3><p>{{ t('man2_p') }}</p></div></div>
    <div class="manline"><div><h3>{{ t('man3_t') }}</h3><p>{{ t('man3_p') }}</p></div></div>
    <div class="manline"><div><h3>{{ t('man4_t') }}</h3><p>{{ t('man4_p') }}</p></div></div>
    <div class="manline"><div><h3>{{ t('man5_t') }}</h3><p>{{ t('man5_p') }}</p></div></div>
  </div>
  <p class="lede" style="margin-top:26px">{{ t('man_close') }}</p>
  <div class="row">
    <router-link class="btn pri" to="/how">{{ t('hero_cta_how') }}</router-link>
    <router-link class="btn" to="/overview">{{ t('nav_home') }}</router-link>
  </div>
</template>
<script>
import { t } from '../i18n'
export default {
  name: 'ManifestoPage',
  setup() { return { t } }
}
</script>
