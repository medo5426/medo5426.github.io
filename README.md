[![Mohamed Moner’s game engineering portfolio. Open the live website.](assets/game-engineering.jpg)](https://medo5426.github.io/)

[**Live portfolio**](https://medo5426.github.io/) · [Watch reel (0:32)](https://medo5426.github.io/assets/reel.mp4) · [Portfolio PDF](https://medo5426.github.io/portfolio.pdf)

I’m **Mohamed Moner**, a senior Unity developer and founder of [GeekPit Studio](https://geekpit.com/) in Cairo. I was the **sole programmer on 12 Nintendo Switch games** developed with Higgs Games.

## Selected case studies

<p><a href="https://geekpit.com/games/moorhuhn-x/"><img src="assets/games/x.jpg" width="49%" alt="Moorhuhn X — a hunt on the farm in autumn"></a> <a href="https://geekpit.com/games/moorhuhn-winter/"><img src="assets/games/winter.jpg" width="49%" alt="Moorhuhn Winter Edition — a snowy valley at dusk"></a></p>

**[Moorhuhn X](https://geekpit.com/games/moorhuhn-x/) · WebGL and PlayFab**

I reduced the WebGL build size so players had less to download before their first hunt. I also migrated the leaderboards from Unity Services to PlayFab and added a view centered on the player’s rank. A player in 500th place can immediately see the score to beat for 499th.

**[Moorhuhn Winter Edition](https://geekpit.com/games/moorhuhn-winter/) · Menus in 20 languages**

Some translated labels were too long for their buttons. Others used characters missing from the main font. I used TextMesh Pro’s automatic sizing for longer labels and fallback fonts for Japanese, Korean and Chinese.

[All six case studies](https://medo5426.github.io/#work) · [All 12 releases](https://medo5426.github.io/#releases)

## How the site works

This repository contains the static portfolio website. The commercial Unity projects remain private.

- [index.html](index.html) contains the case studies and release index. Without JavaScript, the game cards link directly to the games on GeekPit’s website.
- [styles.css](styles.css) adapts the layout to the screen, highlights keyboard focus and respects reduced motion preferences.
- [site.js](site.js) opens case studies in native dialogs and loads the reel only when you press play. The player includes [English captions](assets/reel.vtt).

<details>
<summary>Run the site locally</summary>

From the repository root, start a local server with Python 3. There are no build steps or packages to install.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8000/` in your browser. Press `Ctrl+C` in the terminal to stop the server.

</details>

---

[contact@geekpit.com](mailto:contact@geekpit.com) · [LinkedIn](https://www.linkedin.com/in/mohamed-moner-42a5bb11b/) · [GeekPit Studio](https://geekpit.com/)

Game artwork and footage belong to their respective rights holders.
