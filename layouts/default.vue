<script>
import { profile } from '~/data/posts'

export default {
  name: 'DefaultLayout',
  data() {
    return {
      username: profile.username,
    }
  },
}
</script>

<template>
  <div class="page">
    <Header :username="username" />
    <main class="main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 20px 32px 48px;
}

.main {
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-top: 24px;
}

@media (max-width: 600px) {
  .page {
    padding: 16px 12px 40px;
  }
}
</style>
