<!--
  Title slide. Frontmatter (all optional):
    event:   "KotlinConf · Copenhagen · May 2026"   (mono eyebrow above the title)
    speaker: "Your Name"
    role:    "Role, Company · @handle"
    mascot:  Kodee variant, default `waving-walking`
    titleSize: heading size in 1920-wide pixels, default `144px`
  Content: `# Title`, then one paragraph for the subtitle.
  Set `kodee: false` so the theme's own mascot layer stays out of the way.
-->
<template>
  <div class="slidev-layout kt-layout kt-title" :style="{ '--kt-title-size': $frontmatter.titleSize }">
    <KtStage>
      <KtGoldenPanel mirrored class="kt-title-panel" />
      <KtMascot :variant="$frontmatter.mascot ?? 'waving-walking'" class="kt-title-mascot" />
      <div class="kt-title-column">
        <div class="kt-title-top">
          <p v-if="$frontmatter.event" class="kt-eyebrow">{{ $frontmatter.event }}</p>
          <div class="kt-body"><slot /></div>
        </div>
        <div v-if="$frontmatter.speaker || $frontmatter.role" class="kt-speaker">
          <p v-if="$frontmatter.speaker" class="kt-speaker-name">{{ $frontmatter.speaker }}</p>
          <p v-if="$frontmatter.role" class="kt-speaker-role">{{ $frontmatter.role }}</p>
        </div>
      </div>
    </KtStage>
  </div>
</template>
