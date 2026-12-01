<script setup lang="ts">
import type { ThemeHeroAction } from '@vuepress/theme-default/client'
import theme, {
  VPButton,
  useThemePageFrontmatter,
} from '@vuepress/theme-default/client'
import { computed } from 'vue'

interface HeroActionWithIcon extends ThemeHeroAction {
  icon?: string
}

const ParentLayout = theme.Layout
const frontmatter = useThemePageFrontmatter()
const heroActions = computed(
  () => frontmatter.value.heroActions as HeroActionWithIcon[] | undefined,
)
</script>

<template>
  <ParentLayout>
    <template #home-hero-info-after>
      <div v-if="heroActions?.length" class="vp-hero-actions">
        <div
          v-for="action in heroActions"
          :key="action.link"
          class="vp-hero-action"
        >
          <VPButton
            tag="a"
            size="medium"
            :theme="
              action.theme ?? (action.type === 'secondary' ? 'alt' : 'brand')
            "
            :href="action.link"
            :target="action.target"
            :rel="action.rel"
          >
            <!-- eslint-disable-next-line vue/no-undef-components -->
            <VPIcon
              v-if="action.icon"
              class="vp-hero-action-icon"
              :icon="action.icon"
            />
            <span>{{ action.text }}</span>
          </VPButton>
        </div>
      </div>
    </template>
  </ParentLayout>
</template>

<style scoped>
.vp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  margin: -0.375rem;
  padding-top: 1.5rem;
}

.vp-hero.has-image .vp-hero-actions {
  justify-content: center;
}

@media (min-width: 40rem) {
  .vp-hero-actions {
    padding-top: 2rem;
  }
}

@media (min-width: 60rem) {
  .vp-hero.has-image .vp-hero-actions {
    justify-content: flex-start;
  }
}

.vp-hero-action {
  flex-shrink: 0;
  padding: 0.375rem;
}

.vp-hero-action-icon {
  margin-inline-end: 0.375rem;
  font-size: 1.1em;
}
</style>
