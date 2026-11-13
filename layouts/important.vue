<!--
  Key-message slide. Use it once or twice per talk.
  Content: `# The one thing to remember`, then one paragraph of why.
  Frontmatter: `mascot` (default `jumping`), and `kodee: false` to hide the
  theme's own mascot layer.
-->
<template>
  <div class="slidev-layout kt-layout kt-important">
    <KtStage>
      <KtMascot :variant="$frontmatter.mascot ?? 'jumping'" class="kt-important-mascot" />
      <div class="kt-important-column">
        <div class="kt-body"><slot /></div>
      </div>
    </KtStage>
  </div>
</template>
