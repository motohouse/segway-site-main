function showCategory(category) {
  document.querySelectorAll('.products-panel').forEach(panel => {
    panel.classList.remove('active');
  });

  document.getElementById(category + '-products').classList.add('active');
}