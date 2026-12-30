<template>
  <div class="hero">
    <h1>{{ t('hero_title') }}</h1>
    <p class="lede">{{ t('hero_body') }}</p>
    <div class="row">
      <router-link class="btn pri" to="/how">{{ t('hero_cta_how') }}</router-link>
    </div>
    <div class="mock">
      <p class="label">{{ t('q_label') }}</p>
      <p class="q">{{ t('q_text') }}</p>
      <p class="label">{{ t('a_label') }}</p>
      <p class="a">{{ t('a_text') }}</p>
      <p class="src">{{ t('src_label') }}: {{ t('src_text') }}</p>
      <div class="warnbox"><b>{{ t('warn_label') }}.</b> <span>{{ t('warn_text') }}</span></div>
    </div>
    <figure class="shot">
      <img src="/images/research.png" :alt="t('shot_research')" loading="eager">
      <figcaption>{{ t('shot_research') }}</figcaption>
    </figure>
  </div>
  <div class="section">
    <h2>{{ t('home_benefits_t') }}</h2>
    <div class="rows">
      <div class="rowitem">
        <h3>{{ t('b1_t') }}</h3>
        <p>{{ t('b1_p') }}</p>
      </div>
      <div class="rowitem">
        <h3>{{ t('b2_t') }}</h3>
        <p>{{ t('b2_p') }}</p>
      </div>
      <div class="rowitem">
        <h3>{{ t('b3_t') }}</h3>
        <p>{{ t('b3_p') }}</p>
      </div>
    </div>
    <figure class="shot">
      <img src="/images/overview.png" :alt="t('shot_overview')" loading="lazy">
      <figcaption>{{ t('shot_overview') }}</figcaption>
    </figure>
  </div>
  <div class="section">
    <h2>{{ t('home_cta_t') }}</h2>
    <p>{{ t('home_cta_p') }}</p>
    <div class="row" style="margin-top:16px">
      <router-link class="btn pri" to="/how">{{ t('hero_cta_how') }}</router-link>
    </div>
  </div>
</template>
<script>
import { t } from '../i18n'
export default {
  name: 'HomePage',
  setup() { return { t } }
}
</script>
