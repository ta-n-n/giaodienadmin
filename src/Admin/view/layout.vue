<template>
  <!-- Nội dung chính của layout -->
  <div class="left-side">
  </div>
  <sidebar :menu-items="sidebarMenu" />
  <div class="wrapper">
    <div class="content-wrapper">
      <!-- Topnav component -->
    <topnav/>
      
      <!-- Main content area -->
      <router-view></router-view>
    </div>
  </div>
  <!-- Footer component -->
  <main-footer
    :version="version"
    @show-keyboard-shortcuts="$emit('show-keyboard-shortcuts')"
  />

  <!-- Delete confirmation modal component -->
  <delete-confirmation-modal
    :message="deleteMessage"
    :resource="resource"
    @confirm="$emit('confirm-delete')"
  />

  <!-- Custom scripts slot -->
  <slot name="scripts"></slot>
</template>

<script>
import Footer from './partials/footer.vue';
import Sidebar from './partials/sidebar.vue'; 
import Topnav from './partials/top_nav.vue';

export default {
  name: 'AppLayout',
  components: {
    Footer,
    Sidebar,
    Topnav,
  },
  props: {
    adminLabel: {
      type: String,
      default: 'Admin Panel'
    },
    userRole: {
      type: String,
      default: 'Admin'
    },
    userEmail: {
      type: String,
      default: 'admin@gmail.com'
    },
    version: {
      type: String,
      default: '1.0.0'
    },
    deleteMessage: {
      type: String,
      default: ''
    },
    resource: {
      type: String,
      default: ''
    },
    sidebarMenu: {
      type: Object,
      default: () => ({
        content: 'Content',
        sales: 'Sales',
        system: 'System',
        localization: 'Localization',
        appearance: 'Appearance',
        tools: 'Tools',
        update: 'Update'
      })
    },
    csrfToken: {
      type: String,
      default: ''
    }
  }
};
</script>