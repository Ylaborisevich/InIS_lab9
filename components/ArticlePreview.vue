<script>
export default {
  name: 'ArticlePreview',
  props: {
    image: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },
  },
  computed: {
    backgroundStyle() {
      return {
        backgroundImage: `url(${this.image})`,
      }
    },
  },
}
</script>

<template>
  <NuxtLink :to="`/posts/${slug}`" class="preview-link">
    <article class="preview" :style="backgroundStyle">
      <div class="overlay">
        <h2 class="title">{{ title }}</h2>
        <p class="description">{{ description }}</p>
      </div>
    </article>
  </NuxtLink>
</template>

<style scoped>
.preview-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.preview {
  position: relative;
  width: 100%;
  min-height: 260px;
  border-radius: 14px;
  overflow: hidden;
  background-size: cover;
  background-position: center;
  background-color: #d4d4d4;
  border: 1px solid #d4d4d4;
}

.overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 24px 20px 18px;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.65) 0%,
    rgba(0, 0, 0, 0.25) 55%,
    transparent 100%
  );
}

.title {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}

.description {
  margin: 0;
  font-size: 14px;
  color: #f0f0f0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}
</style>
