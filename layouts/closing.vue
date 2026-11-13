<!--
  Closing slide, the mirror of the title slide.
  Content: `# Thank you!`, optionally a paragraph.
  Frontmatter (optional):
    eyebrow: "Questions?" (default)
    links:   list of { label, value }, e.g. [{ label: Slides, value: kotl.in/x }]
    mascot:  Kodee variant, default `heart`
  Set `kodee: false` so the theme's own mascot layer stays out of the way.
-->
<template>
  <div class="slidev-layout kt-layout kt-closing">
    <KtStage>
      <KtGoldenPanel mirrored class="kt-closing-panel" />
      <KtMascot :variant="$frontmatter.mascot ?? 'heart'" class="kt-closing-mascot" />
      <div class="kt-closing-column">
        <p class="kt-eyebrow">{{ $frontmatter.eyebrow ?? 'Questions?' }}</p>
        <div class="kt-body"><slot /></div>
        <div v-if="$frontmatter.links?.length" class="kt-links">
          <template v-for="link in $frontmatter.links" :key="link.label">
            <p class="kt-eyebrow">{{ link.label }}</p>
            <p class="kt-link-value">{{ link.value }}</p>
          </template>
        </div>
      </div>
    </KtStage>
  </div>
</template>
