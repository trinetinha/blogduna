// Filtro por marcador ou autor na página inicial (?marcador=agua ou ?autor=rafael), como no Blogger.
(function () {
  var params = new URLSearchParams(window.location.search);
  var marcador = params.get("marcador");
  var autor = params.get("autor");
  var list = document.querySelector(".post-list");
  if (!list || (!marcador && !autor)) return;

  function nome(containerId, slug) {
    var el = document.querySelector("#" + containerId + ' [data-slug="' + slug + '"]');
    return el ? el.textContent : slug;
  }

  var cards = list.querySelectorAll(".post-card");
  var shown = 0;
  cards.forEach(function (card) {
    var ok = true;
    if (marcador) ok = (" " + card.dataset.marcadores + " ").indexOf(" " + marcador + " ") !== -1;
    if (autor) ok = ok && (" " + card.dataset.autores + " ").indexOf(" " + autor + " ") !== -1;
    card.hidden = !ok;
    if (ok) shown++;
  });

  var note = document.getElementById("filtro");
  var text = document.getElementById("filtro-texto");
  var plural = shown === 1 ? "postagem" : "postagens";
  if (marcador) {
    text.textContent = "Mostrando " + shown + " " + plural + " com o marcador “" + nome("nomes-marcadores", marcador) + "”.";
  } else {
    text.textContent = "Mostrando " + shown + " " + plural + " de " + nome("nomes-autores", autor) + ".";
  }
  note.hidden = false;
})();
