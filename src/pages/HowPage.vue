<template>
  <h1>{{ t('how_title') }}</h1>
  <p class="lede">{{ t('how_body') }}</p>
  <div class="rowitem">
    <div class="step"><h3>{{ t('s1_t') }}</h3><p>{{ t('s1_p') }}</p></div>
    <div class="step"><h3>{{ t('s2_t') }}</h3><p>{{ t('s2_p') }}</p></div>
    <div class="step"><h3>{{ t('s3_t') }}</h3><p>{{ t('s3_p') }}</p></div>
  </div>
  <figure class="shot">
    <img src="/images/knowledge-base.png" :alt="t('shot_kb')" loading="lazy">
    <figcaption>{{ t('shot_kb') }}</figcaption>
  </figure>
  <div class="section">
    <h2>{{ t('how_watch_t') }}</h2>
    <div class="rows">
      <div class="rowitem">
        <h3>{{ t('w1_t') }}</h3>
        <p>{{ t('w1_p') }}</p>
      </div>
      <div class="rowitem">
        <h3>{{ t('w2_t') }}</h3>
        <p>{{ t('w2_p') }}</p>
      </div>
      <div class="rowitem">
        <h3>{{ t('w3_t') }}</h3>
        <p>{{ t('w3_p') }}</p>
      </div>
    </div>
    <div class="shot-grid">
      <figure class="shot">
        <img src="/images/claims.png" :alt="t('shot_claims')" loading="lazy">
        <figcaption>{{ t('shot_claims') }}</figcaption>
      </figure>
      <figure class="shot">
        <img src="/images/evidence.png" :alt="t('shot_evidence')" loading="lazy">
        <figcaption>{{ t('shot_evidence') }}</figcaption>
      </figure>
    </div>
  </div>
  <div class="section">
    <h2>{{ t('res_title') }}</h2>
    <p>{{ t('res_body') }}</p>
    <p class="bigline"><b>{{ t('r1_b') }}</b> {{ t('r1_s') }}.</p>
    <p class="bigline"><b>{{ t('r2_b') }}</b> {{ t('r2_s') }}.</p>
    <p class="bigline"><b>{{ t('r3_b') }}</b> {{ t('r3_s') }}.</p>
    <h3 style="font-size:16px;font-weight:500;margin-bottom:6px">{{ t('res_speed_t') }}</h3>
    <p style="margin-bottom:18px">{{ t('res_speed_p') }}</p>
    <h3 style="font-size:16px;font-weight:500;margin-bottom:6px">{{ t('res_quality_t') }}</h3>
    <p style="margin-bottom:18px">{{ t('res_quality_p') }}</p>
    <h3 style="font-size:16px;font-weight:500;margin-bottom:6px">{{ t('res_limits_t') }}</h3>
    <p>{{ t('res_limits_p') }}</p>
    <figure class="shot">
      <img src="/images/graph.png" :alt="t('shot_graph')" loading="lazy">
      <figcaption>{{ t('shot_graph') }}</figcaption>
    </figure>
    <div class="row" style="margin-top:22px">
      <router-link class="btn pri" to="/manifesto">{{ t('nav_manifesto') }}</router-link>
    </div>
  </div>
</template>
<script>
import { t } from '../i18n'
export default {
  name: 'HowPage',
  setup() { return { t } }
}
</script>
