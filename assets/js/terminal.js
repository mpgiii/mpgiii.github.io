(function () {
	boot();
	spotifyPlayer();

	var last = document.querySelector('.last');
	if (!last) return;

	var SPOTIFY = 'https://open.spotify.com/artist/27xZo1hfodFMSowIWRdgxH';
	var ALBUMS = [
		['Where I Am', '2023', 'https://open.spotify.com/album/30x2oLFfN8C5UO5xFWZDGY'],
		['Dependent', '2021', 'https://open.spotify.com/album/2IdMqNstAIM65lKNGq22c7']
	];
	var SOCIALS = [
		['email', 'mailto:3@georgariou.com', '3@georgariou.com'],
		['bluesky', 'https://bsky.app/profile/georgariou.com'],
		['discord', 'https://discord.com/users/mpgiii'],
		['github', 'https://github.com/mpgiii'],
		['instagram', 'https://instagram.com/mpgiii'],
		['linkedin', 'https://linkedin.com/in/georgariou3']
	];
	var FILES = {
		'about.txt': [
			"Hi, I'm Michael. I'm an embedded software engineer at Apple, working on",
			'internal debug tooling. Before that, I was at Amazon and Aruba Networks.',
			'',
			'Cal Poly SLO, B.S. Computer Engineering, 2021.',
			'Outside of work: music production, homebrew and jailbreaking, election',
			'security, and collecting vinyl, video games, and sneakers.'
		],
		'music.txt': null,
		'resume.pdf': null,
		'stewart.txt': null
	};
	var SECTIONS = ['whoami', 'about', 'music', 'contact'];

	// build the interactive prompt in place of the static one
	var out = document.createElement('div');
	out.className = 'shell-out';
	out.setAttribute('aria-live', 'polite');

	var form = document.createElement('form');
	form.className = 'cmd last shell';
	form.innerHTML = '<label for="shell-in" class="ps1">mpgiii@georgariou:~$</label> ';
	var input = document.createElement('input');
	input.id = 'shell-in';
	input.type = 'text';
	input.autocomplete = 'off';
	input.autocapitalize = 'off';
	input.spellcheck = false;
	input.placeholder = "type 'help'";
	input.setAttribute('aria-label', 'Terminal command');
	form.appendChild(input);

	last.replaceWith(out, form);

	var nav = document.querySelector('.titlebar ul');
	if (nav && document.getElementById('contact')) {
		var li = document.createElement('li');
		li.innerHTML = '<a href="#shell-in">shell</a>';
		li.firstChild.addEventListener('click', function (e) {
			e.preventDefault();
			form.scrollIntoView({ block: 'center' });
			input.focus({ preventScroll: true });
		});
		nav.appendChild(li);
	}

	// output helpers
	function line(text, cls) {
		var p = document.createElement('p');
		if (cls) p.className = cls;
		p.textContent = text;
		out.appendChild(p);
		return p;
	}
	function link(label, href, prefix) {
		var p = document.createElement('p');
		if (prefix) p.appendChild(document.createTextNode(prefix));
		var a = document.createElement('a');
		a.href = href;
		a.textContent = label;
		p.appendChild(a);
		out.appendChild(p);
	}
	function echoCmd(cmd) {
		var p = line('', 'cmd');
		var ps1 = document.createElement('span');
		ps1.className = 'ps1';
		ps1.textContent = 'mpgiii@georgariou:~$';
		p.appendChild(ps1);
		p.appendChild(document.createTextNode(' ' + cmd));
	}
	function goTo(id) {
		var el = document.getElementById(id);
		if (!el) return false;
		el.scrollIntoView();
		return true;
	}

	var COMMANDS = {
		help: function () {
			line('available commands:');
			[
				['whoami', 'who I am'],
				['ls', 'list files'],
				['cat <file>', 'print a file (try about.txt)'],
				['open <file>', 'open a file (try resume.pdf)'],
				['cd <section>', 'jump to ' + SECTIONS.join(', ')],
				['music', 'what I make'],
				['socials', 'where to find me'],
				['contact', 'get in touch'],
				['resume', 'open my resume'],
				['stewart', 'meet my cat'],
				['history', 'previous commands'],
				['clear', 'clear the screen']
			].forEach(function (c) {
				line('  ' + (c[0] + '              ').slice(0, 14) + c[1], 'dim');
			});
		},
		whoami: function () {
			line('Michael Georgariou III');
			line('embedded software engineer @ apple · bay area, ca', 'dim');
		},
		ls: function () {
			line(Object.keys(FILES).join('  '));
		},
		cat: function (args) {
			var f = args[0];
			if (!f) return line('stewart');
			if (f === 'proof.txt') return line('Otherwise.', 'big');
			if (!(f in FILES)) return line('cat: ' + f + ': No such file or directory', 'err');
			if (f === 'resume.pdf') return line("cat: resume.pdf: binary file. try 'open resume.pdf'", 'err');
			if (f === 'stewart.txt') return COMMANDS.stewart();
			if (f === 'music.txt') {
				return ALBUMS.forEach(function (a) {
					var p = document.createElement('p');
					var link = document.createElement('a');
					link.href = a[2];
					link.textContent = a[0];
					p.appendChild(link);
					p.appendChild(document.createTextNode('            '.slice(a[0].length) + ' ' + a[1] + '  album'));
					out.appendChild(p);
				});
			}
			FILES[f].forEach(function (t) { line(t); });
		},
		open: function (args) {
			var f = args[0];
			if (!f) return line('open: missing file operand', 'err');
			if (!(f in FILES)) return line('open: ' + f + ': No such file or directory', 'err');
			if (f === 'resume.pdf') return COMMANDS.resume();
			COMMANDS.cat([f]);
		},
		cd: function (args) {
			var d = (args[0] || '~').replace(/^~?\/?/, '').replace(/\/$/, '');
			if (d === '' || d === '..') return goTo('whoami');
			if (SECTIONS.indexOf(d) === -1) return line('bash: cd: ' + args[0] + ': No such file or directory', 'err');
			goTo(d);
		},
		pwd: function () { line('/home/mpgiii'); },
		music: function () {
			COMMANDS.cat(['music.txt']);
			link('play on spotify', SPOTIFY, '→ ');
		},
		socials: function () {
			SOCIALS.forEach(function (s) { link(s[2] || s[0], s[1], '→ '); });
		},
		contact: function () {
			link('3@georgariou.com', 'mailto:3@georgariou.com', 'email: ');
			line('or use the form above. scrolling there now…', 'dim');
			goTo('contact');
		},
		resume: function () {
			link('resume.pdf', 'resume.pdf', 'opening ');
			window.open('resume.pdf', '_blank', 'noopener');
		},
		stewart: function () {
			line('Stewart: fluffy, black, and in charge.');
			line('  /\\_/\\', 'hl');
			line(' ( o.o )', 'hl');
			line('  > ^ <', 'hl');
		},
		echo: function (args) { line(args.join(' ')); },
		date: function () { line(new Date().toString()); },
		history: function () {
			hist.forEach(function (h, i) { line(('  ' + (i + 1)).slice(-3) + '  ' + h, 'dim'); });
		},
		clear: function () { out.textContent = ''; }
	};

	var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// easter eggs: runnable, but left out of help and tab completion
	var HIDDEN = {
		sudo: function (args) {
			if (args.join(' ').toLowerCase() === 'make me a sandwich') return line('Okay.');
			line('mpgiii is not in the sudoers file. This incident will be reported.', 'err');
		},
		make: function (args) {
			if (args.join(' ').toLowerCase() === 'me a sandwich') return line('What? Make it yourself.');
			line('make: *** No targets specified and no makefile found.  Stop.', 'err');
		},
		rm: function (args) {
			var flags = args.filter(function (a) { return a[0] === '-'; }).join('');
			var target = args.filter(function (a) { return a[0] !== '-'; })[0];
			if (!target) return line('rm: missing operand', 'err');
			if (/r/.test(flags) && /f/.test(flags) && /^(\/|~|\/\*|\*)$/.test(target)) return meltdown();
			line('rm: ' + target + ': Permission denied', 'err');
		},
		vim: function () {
			line('how do I exit this', 'dim');
			line("(hint: you're already out. try ':q' anyway)", 'dim');
		},
		':q': function () { line('finally, freedom.'); },
		exit: function () { line('there is no escape.', 'err'); },
		hello: function () { line("hey! try 'help' to look around."); },
		coffee: function () { line('418 I\'m a teapot', 'err'); },
		ping: function () { line('pong'); }
	};
	HIDDEN.vi = HIDDEN.nano = HIDDEN.vim;
	HIDDEN.logout = HIDDEN.exit;
	HIDDEN.hi = HIDDEN.hey = HIDDEN.hello;

	function meltdown() {
		var victims = [
			'/home/mpgiii/stewart.txt', '/home/mpgiii/music.txt', '/home/mpgiii/about.txt',
			'/images/stewart.webp', '/images/nintendo.webp', '/images/portrait.webp',
			'/assets/js/terminal.js', '/assets/css/site.css',
			'/resume.pdf', '/proof.html', '/404.html', '/index.html'
		];
		function done() {
			line('');
			line("just kidding. nothing was deleted. please don't do that on a real computer.");
			input.disabled = false;
			input.focus();
		}
		if (reduceMotion) return done();
		input.disabled = true;
		var i = 0;
		(function next() {
			if (i < victims.length) {
				line("removed '" + victims[i++] + "'", 'err');
				form.scrollIntoView({ block: 'nearest' });
				setTimeout(next, 90);
			} else {
				line("removed directory '/'", 'err');
				setTimeout(done, 900);
			}
		})();
	}

	var hist = [];
	var pos = 0;

	function run(raw) {
		var cmd = raw.trim();
		echoCmd(cmd);
		if (!cmd) return;
		hist.push(cmd);
		var parts = cmd.split(/\s+/);
		var name = parts[0].toLowerCase();
		var has = Object.prototype.hasOwnProperty;
		var fn = (has.call(COMMANDS, name) && COMMANDS[name]) || (has.call(HIDDEN, name) && HIDDEN[name]);
		if (fn) fn(parts.slice(1));
		else line('bash: ' + parts[0] + ": command not found. try 'help'", 'err');
	}

	// konami code: a pixel-art Stewart strolls across the screen
	var KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
	var kpos = 0;
	document.addEventListener('keydown', function (e) {
		var t = e.target;
		if (t !== input && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
		var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
		if (k === KONAMI[kpos]) kpos++;
		else if (!(k === 'ArrowUp' && kpos === 2)) kpos = k === KONAMI[0] ? 1 : 0;
		if (kpos === KONAMI.length) {
			kpos = 0;
			stroll();
		}
	});

	function stroll() {
		if (document.querySelector('.stewart')) return;
		var body = [
			'...........#..#.',
			'#..........####.',
			'#..........##y#.',
			'.#.........#####',
			'.##############.',
			'..############..',
			'..############..'
		];
		var legs = ['..##.##....##.##', '...##.##..##.##.'];
		var px = 5;
		function rects(rows, y0) {
			var s = '';
			rows.forEach(function (row, y) {
				for (var x = 0; x < row.length; x++) {
					if (row[x] === '#') s += '<rect x="' + x * px + '" y="' + (y0 + y) * px + '" width="' + px + '" height="' + px + '"/>';
					if (row[x] === 'y') s += '<rect x="' + x * px + '" y="' + (y0 + y) * px + '" width="' + px + '" height="' + px + '" fill="#e3b341"/>';
				}
			});
			return s;
		}
		var cat = document.createElement('div');
		cat.className = 'stewart';
		cat.setAttribute('aria-hidden', 'true');
		cat.innerHTML = '<svg width="' + 16 * px + '" height="' + 8 * px + '" shape-rendering="crispEdges" fill="#05070a">' +
			rects(body, 0) +
			'<g class="f1">' + rects([legs[0]], 7) + '</g>' +
			'<g class="f2">' + rects([legs[1]], 7) + '</g>' +
			'</svg><span>stewart</span>';
		document.body.appendChild(cat);
		cat.addEventListener('animationend', function (e) {
			if (e.target === cat) cat.remove();
		});
	}

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		run(input.value);
		input.value = '';
		pos = hist.length;
		input.placeholder = '';
		if (document.activeElement === input) form.scrollIntoView({ block: 'nearest' });
	});

	input.addEventListener('keydown', function (e) {
		if (e.key === 'ArrowUp' && hist.length) {
			e.preventDefault();
			pos = Math.max(0, pos - 1);
			input.value = hist[pos];
		} else if (e.key === 'ArrowDown' && hist.length) {
			e.preventDefault();
			pos = Math.min(hist.length, pos + 1);
			input.value = hist[pos] || '';
		} else if (e.key === 'Tab') {
			var v = input.value;
			var parts = v.split(' ');
			var pool = parts.length === 1 ? Object.keys(COMMANDS)
				: parts[0] === 'cat' || parts[0] === 'open' ? Object.keys(FILES)
				: parts[0] === 'cd' ? SECTIONS : [];
			var word = parts[parts.length - 1];
			var hits = pool.filter(function (c) { return c.indexOf(word) === 0; });
			if (!hits.length || (!word && parts.length === 1)) return;
			e.preventDefault();
			if (hits.length === 1) {
				parts[parts.length - 1] = hits[0];
				input.value = parts.join(' ') + (parts.length === 1 ? ' ' : '');
			} else if (hits.length > 1) {
				echoCmd(v);
				line(hits.join('  '), 'dim');
			}
		} else if (e.key === 'l' && e.ctrlKey) {
			e.preventDefault();
			COMMANDS.clear();
		}
	});

	// first-visit boot sequence; index.html's <head> adds .boot when it should run
	function boot() {
		var root = document.documentElement;
		if (!root.classList.contains('boot')) return;
		try { localStorage.setItem('booted', '1'); } catch (e) {}

		var screen = document.createElement('div');
		screen.className = 'bootscreen';
		screen.setAttribute('aria-hidden', 'true');
		document.body.appendChild(screen);

		var lines = [
			['', 'booting georgariou.com...'],
			['ok', 'Mounted /home/mpgiii'],
			['ok', 'Loaded about.txt'],
			['ok', 'Started music.service'],
			['ok', 'Fed stewart'],
			['ok', 'Reached target website']
		];
		var i = 0;
		var timer;
		function finish() {
			clearTimeout(timer);
			['keydown', 'pointerdown'].forEach(function (ev) { window.removeEventListener(ev, finish, true); });
			screen.remove();
			root.classList.remove('boot');
		}
		function next() {
			if (i === lines.length) {
				timer = setTimeout(finish, 700);
				return;
			}
			var p = document.createElement('p');
			if (lines[i][0] === 'ok') {
				var ok = document.createElement('span');
				ok.className = 'ok';
				ok.textContent = '[  OK  ] ';
				p.appendChild(ok);
			}
			p.appendChild(document.createTextNode(lines[i][1]));
			screen.appendChild(p);
			i++;
			timer = setTimeout(next, 350);
		}
		['keydown', 'pointerdown'].forEach(function (ev) { window.addEventListener(ev, finish, true); });
		next();
	}

	// click-to-load Spotify embed, so nothing from Spotify loads until asked for
	function spotifyPlayer() {
		var play = document.querySelector('#music .btn');
		if (!play) return;
		var btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'btn alt';
		btn.textContent = 'listen here';
		play.after(' ', btn);
		btn.addEventListener('click', function () {
			var frame = document.createElement('iframe');
			frame.className = 'spotify';
			frame.title = 'Georgariou on Spotify';
			frame.src = 'https://open.spotify.com/embed/artist/27xZo1hfodFMSowIWRdgxH?theme=0';
			frame.height = '352';
			frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
			frame.loading = 'lazy';
			play.parentNode.after(frame);
			btn.remove();
		});
	}
})();
