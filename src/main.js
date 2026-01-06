import './style.css'

const headerContainer = document.getElementById('header');

fetch('/src/partials/header.html')
  .then(res => res.text())
  .then(html => {
    headerContainer.innerHTML = html;
  });