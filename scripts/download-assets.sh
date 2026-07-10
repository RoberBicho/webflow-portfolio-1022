#!/usr/bin/env bash
# Descarga los assets de las páginas US1 desde el CDN de Webflow a public/assets.
# Formato de cada fila: <url>|<destino relativo a public/>
set -u
ROOT="c:/Users/Bichi/Desktop/Programacion/old/RobertoWeb/portfolio_2026/webflow-portfolio-1022"
BASE="https://uploads-ssl.webflow.com/61520d916c0f062ccd201f91"
BASEV="https://uploads-ssl.webflow.com/577a17a71a78df7357099a96"

MAP=$(cat <<'EOF'
577a9655280cf6ac333cc141_For_Wes-poster-00001.jpg|assets/video/hero-poster.jpg|V
61520d916c0f060fde202097_For_Wes-transcode.mp4|assets/video/hero-video.mp4
61520d916c0f060fde202097_For_Wes-transcode.webm|assets/video/hero-video.webm
61520d916c0f0642ef202067_Icon-facebook.png|assets/img/icon-facebook.png
61520d916c0f06fadb201fe2_Icon-twitter.png|assets/img/icon-twitter.png
61522389655ec7adfec8de79_Linkedin-s%C3%ADmbolo.png|assets/img/icon-linkedin.png
6152c9355f0038391e25f926_Mesa%20de%20trabajo%202_1YoBusiness.png|assets/img/home-negocio.png
6152c9cb400fd7730fe4dc43_Mesa%20de%20trabajo%202YoPlayer.png|assets/img/home-deporte.png
6152c9eb71f5ceb19fd7a18b_favicon-512.png|assets/img/icon-cv.png
61537f20a7ccca11b4705fbe_lnr-leaf.svg|assets/img/lnr-leaf.svg
61537f722d87af70c69b1cfb_lnr-heart.svg|assets/img/lnr-heart.svg
61537f84905f49a2ac8c715a_lnr-smile.svg|assets/img/lnr-smile.svg
61538070b468815a47a5908c_lnr-briefcase.svg|assets/img/lnr-briefcase.svg
6153807bc1319c36dd47d638_lnr-music-note.svg|assets/img/lnr-music-note.svg
615380865ee4060cd62f24d1_lnr-bookmark.svg|assets/img/lnr-bookmark.svg
6154cdf030e0bb02632d2b94_pensamiento-empresarial.png|assets/img/card-logica-negocio.png
6154cdfb6c4a09730d95f571_team.png|assets/img/card-soft-skills.png
6154ce08aaf4af40cfc08e89_web-programming.png|assets/img/card-software.png
6156123dea3c36048871e9af_estrella.png|assets/img/star.png
61562c57824c9cf462ac20b5_photo_2021-09-30_23-29-21.jpg|assets/img/og-default.jpg
615f370ea186fba6007fdd59_bm2.jpg|assets/img/home-mockup.jpg
61653e947e24d2f1404829e4_Mesa%20de%20trabajo%201books.png|assets/img/favicon-source.png
61653fdd47fce20bc548ae44_Mesa%20de%20trabajo%201books.png|assets/img/apple-icon-source.png
61520d916c0f065a53202068_Icon-play-white.png|assets/img/icon-play-white.png
6156d33e18ab627fb1b9377f_Front1.png|assets/img/proyecto-front1.png
6156d47e3be5d6d3357a456e_node-js.jpg|assets/img/proyecto-node-js.jpg
6156d9b72ac77b2b6f13c3b7_weather.png|assets/img/proyecto-weather.png
6156da815c7fd375fe5d8136_ecommerce.png|assets/img/proyecto-ecommerce.png
6156db7f0223fb3ee9a09bb7_graphql.png|assets/img/proyecto-graphql.png
6156dbe9ecb1cde789f8f1b0_basicModa.png|assets/img/proyecto-basicmoda.png
626d90790d499935ccc5215a_pnl_para_dummies.png|assets/img/libro-pnl-para-dummies.png
626d91895217f8562983115b_la_sorprendete_verdad_sobre_lo_que_nos_motiva.png|assets/img/libro-la-sorprendente-verdad.png
626d91c8d198e9575308a094_coaching_para_dummies.png|assets/img/libro-coaching-para-dummies.png
626d9211f31a95da4fbdb0bc_ama_tu_caos.png|assets/img/libro-ama-tu-caos.png
626d94db795d94a25bb67364_Mesa%20de%20trabajo%2014_3books.png|assets/img/libro-portada-3.png
626d94efe8a3b13bc4042a55_spin_selling.png|assets/img/libro-spin-selling.png
626d9523e402f59ef708e65b_Mesa%20de%20trabajo%2014_1books.png|assets/img/libro-portada-1.png
626d9551dc441c32b83aba88_lean_startup.png|assets/img/libro-lean-startup.png
626d957a6ae060376269de61_generacion_de_modelos_de_negocio.png|assets/img/libro-generacion-modelos-negocio.png
626d95a55a3abf35346a622d_el_manual_del_emprendedor.png|assets/img/libro-manual-del-emprendedor.png
626d95d0e8a3b12ce9043154_el_arte_de_presentar.png|assets/img/libro-arte-de-presentar.png
626d96b0748494836c71b16d_Mesa%20de%20trabajo%2014_6books.png|assets/img/libro-portada-6.png
626d96c9a62122ead570fd8a_Mesa%20de%20trabajo%2014_5books.png|assets/img/libro-portada-5.png
626d96ec91068543d222f8d7_Mesa%20de%20trabajo%2014_4books.png|assets/img/libro-portada-4.png
61881e268ea18c86ce21ff7f_80798118-grupo-de-personas-de-la-mano-juntos-en-el-parque.jpg|assets/img/gd-personas-parque.jpg
61881f4cf960103394b1a4bb_las-herramientas-tecnologicas-mas-consultadas-en-febrero.jpg|assets/img/gd-herramientas-tecnologicas.jpg
61881f7e2c898c01adf4766b_marketing-digital-todo-lo-que-debes-saber_960x502_crop_center.png|assets/img/gd-marketing-digital.png
61881fea14b638bd3fb40a2a_1-25-696x528.jpg|assets/img/gd-1-25.jpg
EOF
)

fail=0
while IFS='|' read -r src dest kind; do
  [ -z "$src" ] && continue
  if [ "${kind:-}" = "V" ]; then url="$BASEV/$src"; else
    case "$src" in
      577a*) url="$BASEV/$src";;
      *) url="$BASE/$src";;
    esac
  fi
  out="$ROOT/public/$dest"
  code=$(curl -sSL -o "$out" -w "%{http_code}" "$url")
  if [ "$code" = "200" ]; then
    printf "OK  %s -> %s\n" "$code" "$dest"
  else
    printf "ERR %s -> %s (%s)\n" "$code" "$dest" "$url"
    fail=$((fail+1))
  fi
done <<< "$MAP"
echo "--- fallos: $fail ---"
