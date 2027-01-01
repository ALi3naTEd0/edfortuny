---
title: Rate Me!
summary: Una app de código abierto para calificar álbumes canción por canción, organizarlos en listas y compartirlos. Ya está en F-Droid y Flathub.
kind: product
years: "2024–2026"
order: 3
languages: [Dart]
stack: [Flutter, SQLite, Android, Flatpak, GitHub Actions]
site: https://ali3nated0.github.io/RateMe/
repo: https://github.com/ALi3naTEd0/RateMe
stores:
  - { id: fdroid, url: "https://f-droid.org/packages/com.ali3nated0.rateme/" }
  - { id: flathub, url: "https://flathub.org/apps/io.github.ali3nated0.RateMe" }
cover: /img/rateme-album.webp
coverAlt: "Rate Me! 2.0: página de un álbum con el color de su portada y la calificación de cada canción"
icon: /img/rateme-icon.png
role: "Solo: diseño, código y versiones"
facts:
  - { k: "Fuentes", v: "Apple Music, Spotify, Deezer, Discogs, Bandcamp" }
  - { k: "Publicada en", v: "F-Droid · Flathub" }
  - { k: "Corre en", v: "Android · Linux · Windows · macOS" }
---

## Qué hace

Rate Me! permite calificar cada canción de un álbum del 0 al 10 y ver una calificación general del disco. Los álbumes vienen de Apple Music, Spotify, Deezer, Discogs y Bandcamp, y se pueden organizar en listas propias con notas personales. La colección funciona sin internet.

## La versión 2.0

- **Rediseño completo:** menú fijo con Colección, Búsqueda y Listas, que se adapta al celular y a ventanas angostas. Cada álbum toma el color real de su portada.
- **Menos pasos:** un álbum se guarda solo con su primera calificación, nota o lista.
- **Un respaldo completo:** la importación termina entera o no cambia nada.
- **Enlaces de Spotify sin llaves:** la app encuentra el mismo álbum en Apple Music o Deezer.

## Cómo está hecha

Un solo código en Flutter para Android, Linux, Windows y macOS, con los datos en SQLite. GitHub Actions corre las pruebas, arma los instaladores y prueba que la app abra en cada sistema antes de publicarla.

Las dos tiendas de software libre la revisaron y aceptaron: F-Droid para Android y Flathub para Linux. Quien la instala desde ahí recibe cada versión nueva sin hacer nada.

![Colección en Rate Me! 2.0: portadas con su calificación, búsqueda y orden](/img/rateme-collection.webp)
