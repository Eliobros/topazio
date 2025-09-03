function changeLanguage(lang) {
  const currentPath = window.location.pathname;
  const basePath = currentPath.substring(0, currentPath.lastIndexOf("/") + 1);

  if (lang === 'pt') {
    window.location.href = basePath + "index.html";
  } else if (lang === 'en') {
    window.location.href = basePath + "index-en.html";
  }
}
