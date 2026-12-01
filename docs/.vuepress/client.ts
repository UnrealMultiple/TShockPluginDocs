import { defineClientConfig } from 'vuepress/client'
import CommentPage from './layouts/CommentPage.vue'
import Layout from './layouts/Layout.vue'

export default defineClientConfig({
  layouts: {
    Layout,
    NotFound: Layout,
    // We override the default layout to provide comment service
    CommentPage,
  },
})
