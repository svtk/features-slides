<!--
  Section divider: a purple rule at the golden-ratio height with Kodee
  sitting on it. Content: `# Section title`, then one paragraph.
  Frontmatter: `mascot` (default `sitting`, the pose drawn for the rule),
  and `kodee: false` to hide the theme's own mascot layer.
-->
<template>
  <div class="slidev-layout kt-layout kt-section">
    <KtStage>
      <div class="kt-section-rule" />
      <KtMascot :variant="$frontmatter.mascot ?? 'sitting'" class="kt-section-mascot" />
      <div class="kt-body kt-section-body"><slot /></div>
    </KtStage>
  </div>
</template>
