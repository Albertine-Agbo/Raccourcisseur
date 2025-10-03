function raccourcir() {
  /*
     let lien = ...
     - document.getElementById("lien") : récupère l'élément HTML dont l'id est "lien".
     - .value : prend la valeur saisie dans cet input (toujours une string).
     - Type de la variable 'lien' : string (chaîne de caractères).
     - Attention : la valeur peut contenir des espaces au début/à la fin → utiliser lien.trim()
       pour les enlever si nécessaire.
     - Vérification recommandée : s'assurer que la string n'est pas vide et ressemble à une URL.
  */
  let lien = document.getElementById("lien").value;

  /*
     let id = ...
     - Math.random() : renvoie un nombre aléatoire dans [0, 1).
     - .toString(36) : convertit ce nombre en base 36 (0-9 + a-z), par ex. "0.p9xk8".
     - .substring(2, 7) : on enlève les deux premiers caractères ("0.") et on prend 5 caractères.
     - Type de la variable 'id' : string (ex : "p9xk8").
  */
  let id = Math.random().toString(36).substring(2, 7);

  /*
     let shortUrl = ...
     - Concaténation d'une racine (ici "short.link/") et de l'identifiant généré.
     - Type de la variable 'shortUrl' : string (ex : "short.link/p9xk8").

  */
  let shortUrl = "https://short.link/" + id;

  /*
     Ici on affiche le résultat dans l'élément avec id "resultat".
     - innerText affiche du texte brut (sécurisé contre l'injection HTML).
     - Si tu veux inclure un lien cliquable, utiliser innerHTML avec un <a href="...">.
  */
  document.getElementById("resultat").innerText = "Lien raccourci : " + shortUrl;
}
