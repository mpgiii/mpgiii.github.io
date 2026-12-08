# georgariou.com

Source for my personal website, live at [georgariou.com](https://georgariou.com).

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The main page |
| `404.html` | Shown by GitHub Pages for any missing URL |
| `proof.html` | My website says otherwise |
| `assets/css/site.css` | All styles |
| `assets/js/terminal.js` | The interactive terminal (and easter eggs) |
| `images/` | Read the folder name |

## Running it locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly also works, but `404.html` needs the server because it uses root-relative paths.

## The terminal

The prompt at the bottom of the page is a “working” shell. Without JavaScript, the page works the same and the prompt is just decoration. Up and down arrows recall history, and Tab completes commands and file names.
