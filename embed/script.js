const params = new URLSearchParams(window.location.search);
const text = params.get("title");
const color = params.get("color");
const desc = params.get("desc");
document.head.innerHTML += `<meta property="og:description" content="${desc}">
<meta property="og:title" content="${text}">
<meta property="theme-color" content="${color}">
`;
