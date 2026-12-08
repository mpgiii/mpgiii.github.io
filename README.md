# georgariou.com

Source for my personal website, live at [georgariou.com](https://georgariou.com).

It's a single hand-written page styled like a terminal: plain HTML and CSS, one small script, no frameworks, and no build step. GitHub Pages serves the files as-is.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The main page |
| `404.html` | Shown by GitHub Pages for any missing URL |
| `proof.html` | A standalone page |
| `assets/css/site.css` | All styles |
| `assets/js/terminal.js` | The interactive terminal and easter eggs |
| `images/` | Photos (WebP) |
| `resume.pdf` | My resume |

## Running it locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly also works, but `404.html` needs the server because it uses root-relative paths.

## The terminal

The prompt at the bottom of the page is a working (pretend) shell. Without JavaScript, the page works the same and the prompt is just decoration.

| Command | What it does |
| --- | --- |
| `help` | List commands |
| `whoami` | Who I am |
| `ls` | List files |
| `cat <file>` | Print a text file, like `about.txt` or `music.txt` |
| `open <file>` | Open a file, like `resume.pdf` |
| `cd <section>` | Jump to `whoami`, `about`, `music`, or `contact` |
| `music` | My albums, with Spotify links |
| `socials` | Where to find me |
| `contact` | Email, and a jump to the contact form |
| `resume` | Open my resume |
| `stewart` | Meet my cat |
| `echo`, `date`, `pwd` | What you'd expect |
| `history` | Previous commands |
| `clear` | Clear the screen (or Ctrl+L) |

Up and down arrows recall history, and Tab completes commands and file names.
