const portalRoutes = {
  announcements: 'announcements.html',
  skills: 'skills.html',
  workflow: 'workflow.html',
  agency: 'agency.html'
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-module-target]').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.moduleTarget;
      const focusType = button.dataset.focusType;
      const focusValue = button.dataset.focusValue;
      if (!target || !portalRoutes[target]) return;
      if (focusType && focusValue) {
        sessionStorage.setItem('moduleFocus', JSON.stringify({ type: focusType, value: focusValue }));
      } else {
        sessionStorage.removeItem('moduleFocus');
      }
      window.location.href = portalRoutes[target];
    });
  });
});
