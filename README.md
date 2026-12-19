```text
   █████╗  ██╗    ██╗ ███████╗ ███████╗  ██████╗  ███╗   ███╗ ███████╗
  ██╔══██╗ ██║    ██║ ██╔════╝ ██╔════╝ ██╔═══██╗ ████╗ ████║ ██╔════╝
  ███████║ ██║ █╗ ██║ █████╗   ███████╗ ██║   ██║ ██╔████╔██║ █████╗
  ██╔══██║ ██║███╗██║ ██╔══╝   ╚════██║ ██║   ██║ ██║╚██╔╝██║ ██╔══╝
  ██║  ██║ ╚███╔███╔╝ ███████╗ ███████║ ╚██████╔╝ ██║ ╚═╝ ██║ ███████╗
  ╚═╝  ╚═╝  ╚══╝╚══╝  ╚══════╝ ╚══════╝  ╚═════╝  ╚═╝     ╚═╝ ╚══════╝
                            ███████╗ ██╗  ██╗ ███████╗ ██╗      ██╗
                            ██╔════╝ ██║  ██║ ██╔════╝ ██║      ██║
                            ███████╗ ███████║ █████╗   ██║      ██║
                            ╚════██║ ██║  ██║ ██╔══╝   ██║      ██║
                            ███████║ ██║  ██║ ███████╗ ███████╗ ███████╗
                            ╚══════╝ ╚═╝  ╚═╝ ╚══════╝ ╚══════╝ ╚══════╝
  ~/awesome-shell$ █
```

# Awesome Shell [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center">Shells, prompts, plugins, and the tools that make the terminal feel like home.</p>

A hand-picked collection of command-line shells and the ecosystem around them: frameworks, plugins, prompts, everyday tools, scripting libraries, and ways to learn the shell. Entries with a star badge link to GitHub stargazers, and counts are refreshed weekly. 🗄️ marks archived projects that are still worth knowing. Within each section, entries are sorted by stars, with non-GitHub resources last.

## Contents

- [Shells](#shells)
  - [POSIX-Compatible Shells](#posix-compatible-shells)
  - [Modern and Structured-Data Shells](#modern-and-structured-data-shells)
  - [Other Shells](#other-shells)
- [Customization](#customization)
  - [Frameworks and Plugin Managers](#frameworks-and-plugin-managers)
  - [Plugins and Completions](#plugins-and-completions)
  - [Prompts and Themes](#prompts-and-themes)
- [Interactive Tools](#interactive-tools)
  - [Productivity](#productivity)
  - [Navigation](#navigation)
  - [File Managers](#file-managers)
  - [Search and Find](#search-and-find)
  - [Fuzzy Finders](#fuzzy-finders)
  - [History](#history)
  - [Text and Data Processing](#text-and-data-processing)
  - [Pagers and Viewers](#pagers-and-viewers)
  - [Git](#git)
  - [System Monitoring](#system-monitoring)
  - [Networking and HTTP](#networking-and-http)
  - [Multimedia](#multimedia)
  - [Terminal Multiplexers](#terminal-multiplexers)
  - [Fun](#fun)
- [Shell Scripting](#shell-scripting)
  - [Libraries and Frameworks](#libraries-and-frameworks)
  - [Testing and Linting](#testing-and-linting)
  - [Package and Version Managers](#package-and-version-managers)
  - [Dotfiles](#dotfiles)
- [Learning](#learning)
  - [Guides and References](#guides-and-references)
  - [Books](#books)
  - [Cheat Sheets](#cheat-sheets)
  - [Interactive Learning](#interactive-learning)
- [Desktop Shells (Wayland)](#desktop-shells-wayland)
  - [Wayland Shells](#wayland-shells)
  - [Shell Frameworks](#shell-frameworks)

## Shells

*Command-line shells to live in, from POSIX workhorses to structured-data newcomers.*

### POSIX-Compatible Shells

*Traditional shells that speak POSIX sh and its extensions.*

- [zsh](https://www.zsh.org) - Extensible shell with powerful completion, themes, and plugin ecosystems. [![stars](https://img.shields.io/github/stars/zsh-users/zsh?style=flat-square&label=%E2%98%85)](https://github.com/zsh-users/zsh/stargazers)
- [osh](https://github.com/oils-for-unix/oils) - Bash-compatible shell from the Oil project that adds a modern scripting language. [![stars](https://img.shields.io/github/stars/oils-for-unix/oils?style=flat-square&label=%E2%98%85)](https://github.com/oils-for-unix/oils/stargazers)
- [yash](https://github.com/magicant/yash) - POSIX-compliant shell that extends the standard with practical features for interactive use and scripting. [![stars](https://img.shields.io/github/stars/magicant/yash?style=flat-square&label=%E2%98%85)](https://github.com/magicant/yash/stargazers)
- [mksh](https://github.com/mirabilos/mksh-cvs2git) - MirBSD Korn shell, a compact and portable descendant of pdksh. [![stars](https://img.shields.io/github/stars/mirabilos/mksh-cvs2git?style=flat-square&label=%E2%98%85)](https://github.com/mirabilos/mksh-cvs2git/stargazers)
- [bash](https://www.gnu.org/software/bash) - GNU Bourne Again SHell, the ubiquitous default shell with rich scripting and POSIX heritage.

### Modern and Structured-Data Shells

*Newer shells that treat pipelines as structured data, not plain text.*

- [PowerShell](https://github.com/PowerShell/PowerShell) - Cross-platform shell and scripting language built around objects and .NET. [![stars](https://img.shields.io/github/stars/PowerShell/PowerShell?style=flat-square&label=%E2%98%85)](https://github.com/PowerShell/PowerShell/stargazers)
- [nushell](https://github.com/nushell/nushell) - Rust shell that treats pipelines as structured tables instead of plain text. [![stars](https://img.shields.io/github/stars/nushell/nushell?style=flat-square&label=%E2%98%85)](https://github.com/nushell/nushell/stargazers)
- [xonsh](https://github.com/xonsh/xonsh) - Python-powered shell that mixes shell commands with Python expressions. [![stars](https://img.shields.io/github/stars/xonsh/xonsh?style=flat-square&label=%E2%98%85)](https://github.com/xonsh/xonsh/stargazers)
- [elvish](https://github.com/elves/elvish) - Expressive cross-platform shell that blends shell scripting with structured data and functions. [![stars](https://img.shields.io/github/stars/elves/elvish?style=flat-square&label=%E2%98%85)](https://github.com/elves/elvish/stargazers)
- [murex](https://github.com/lmorg/murex) - Typed, reactive shell and scripting environment aimed at safer DevOps automation. [![stars](https://img.shields.io/github/stars/lmorg/murex?style=flat-square&label=%E2%98%85)](https://github.com/lmorg/murex/stargazers)
- [ion](https://github.com/redox-os/ion) - Modern Rust shell with a clean syntax, rich built-ins, and structured pipelines. [![stars](https://img.shields.io/github/stars/redox-os/ion?style=flat-square&label=%E2%98%85)](https://github.com/redox-os/ion/stargazers)

### Other Shells

*Distinct shell lineages with their own ideas about interaction.*

- [fish](https://github.com/fish-shell/fish-shell) - User-friendly shell with sensible defaults, autosuggestions, and rich completions out of the box. [![stars](https://img.shields.io/github/stars/fish-shell/fish-shell?style=flat-square&label=%E2%98%85)](https://github.com/fish-shell/fish-shell/stargazers)
- [tcsh](https://www.tcsh.org) - Classic C shell with filename completion and command-line editing. [![stars](https://img.shields.io/github/stars/tcsh-org/tcsh?style=flat-square&label=%E2%98%85)](https://github.com/tcsh-org/tcsh/stargazers)

<a href="#contents">↑ Back to contents</a>

## Customization

*Frameworks, plugins, completions, and prompts that make a shell yours.*

### Frameworks and Plugin Managers

*Curated bundles and plugin managers for opinionated setups.*

- [Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh) - Community-driven framework that packages Zsh configuration, hundreds of plugins, and themes behind one installer. [![stars](https://img.shields.io/github/stars/ohmyzsh/ohmyzsh?style=flat-square&label=%E2%98%85)](https://github.com/ohmyzsh/ohmyzsh/stargazers)
- [bash-it](https://github.com/Bash-it/bash-it) - Bash framework collecting aliases, completions, themes, and plugins from the community. [![stars](https://img.shields.io/github/stars/Bash-it/bash-it?style=flat-square&label=%E2%98%85)](https://github.com/Bash-it/bash-it/stargazers)
- [prezto](https://github.com/sorin-ionescu/prezto) - Modular Zsh configuration framework focused on fast startup and organized plugin modules. [![stars](https://img.shields.io/github/stars/sorin-ionescu/prezto?style=flat-square&label=%E2%98%85)](https://github.com/sorin-ionescu/prezto/stargazers)
- [oh-my-fish](https://github.com/oh-my-fish/oh-my-fish) - Framework for managing Fish shell configuration, plugins, and themes. [![stars](https://img.shields.io/github/stars/oh-my-fish/oh-my-fish?style=flat-square&label=%E2%98%85)](https://github.com/oh-my-fish/oh-my-fish/stargazers)
- [fisher](https://github.com/jorgebucaran/fisher) - Plugin manager for Fish that installs, updates, and removes plugins and themes from the command line. [![stars](https://img.shields.io/github/stars/jorgebucaran/fisher?style=flat-square&label=%E2%98%85)](https://github.com/jorgebucaran/fisher/stargazers)
- [antigen](https://github.com/zsh-users/antigen) - Zsh plugin manager that also handles prompt themes and legacy Oh My Zsh plugins. [![stars](https://img.shields.io/github/stars/zsh-users/antigen?style=flat-square&label=%E2%98%85)](https://github.com/zsh-users/antigen/stargazers)
- [oh-my-bash](https://github.com/ohmybash/oh-my-bash) - Community framework that turns Bash into a plugin- and theme-driven shell with automatic updates. [![stars](https://img.shields.io/github/stars/ohmybash/oh-my-bash?style=flat-square&label=%E2%98%85)](https://github.com/ohmybash/oh-my-bash/stargazers)
- [zinit](https://github.com/zdharma-continuum/zinit) - Fast, flexible Zsh plugin manager with turbo loading and support for annexes. [![stars](https://img.shields.io/github/stars/zdharma-continuum/zinit?style=flat-square&label=%E2%98%85)](https://github.com/zdharma-continuum/zinit/stargazers)
- [zimfw](https://github.com/zimfw/zimfw) - Zsh framework built around fast startup, modular plugins, and themes. [![stars](https://img.shields.io/github/stars/zimfw/zimfw?style=flat-square&label=%E2%98%85)](https://github.com/zimfw/zimfw/stargazers)
- [bpkg](https://github.com/bpkg/bpkg) - Lightweight Bash package manager for installing shell scripts and utilities. [![stars](https://img.shields.io/github/stars/bpkg/bpkg?style=flat-square&label=%E2%98%85)](https://github.com/bpkg/bpkg/stargazers)
- [antidote](https://github.com/mattmc3/antidote) - Static Zsh plugin manager that generates a cache for fast startup and supports Oh My Zsh plugins. [![stars](https://img.shields.io/github/stars/mattmc3/antidote?style=flat-square&label=%E2%98%85)](https://github.com/mattmc3/antidote/stargazers)
- [sheldon](https://github.com/rossmacarthur/sheldon) - Fast, configurable Zsh plugin manager with a single TOML config. [![stars](https://img.shields.io/github/stars/rossmacarthur/sheldon?style=flat-square&label=%E2%98%85)](https://github.com/rossmacarthur/sheldon/stargazers)
- [basher](https://github.com/basherpm/basher) - Package manager that installs and manages shell scripts and snippets from Git repositories. [![stars](https://img.shields.io/github/stars/basherpm/basher?style=flat-square&label=%E2%98%85)](https://github.com/basherpm/basher/stargazers)

### Plugins and Completions

*Single-purpose plugins that improve editing, completion, and suggestions.*

- [zsh-autosuggestions](https://github.com/zsh-users/zsh-autosuggestions) - Adds Fish-style suggestions from history and completions as you type in Zsh. [![stars](https://img.shields.io/github/stars/zsh-users/zsh-autosuggestions?style=flat-square&label=%E2%98%85)](https://github.com/zsh-users/zsh-autosuggestions/stargazers)
- [zsh-syntax-highlighting](https://github.com/zsh-users/zsh-syntax-highlighting) - Provides real-time syntax highlighting on the Zsh command line. [![stars](https://img.shields.io/github/stars/zsh-users/zsh-syntax-highlighting?style=flat-square&label=%E2%98%85)](https://github.com/zsh-users/zsh-syntax-highlighting/stargazers)
- [zsh-completions](https://github.com/zsh-users/zsh-completions) - Large collection of additional completion definitions for Zsh. [![stars](https://img.shields.io/github/stars/zsh-users/zsh-completions?style=flat-square&label=%E2%98%85)](https://github.com/zsh-users/zsh-completions/stargazers)
- [zsh-autocomplete](https://github.com/marlonrichert/zsh-autocomplete) - Asynchronous real-time type-ahead completion for Zsh. [![stars](https://img.shields.io/github/stars/marlonrichert/zsh-autocomplete?style=flat-square&label=%E2%98%85)](https://github.com/marlonrichert/zsh-autocomplete/stargazers)
- [fzf-tab](https://github.com/Aloxaf/fzf-tab) - Replaces Zsh's completion menu with fzf-powered fuzzy filtering. [![stars](https://img.shields.io/github/stars/Aloxaf/fzf-tab?style=flat-square&label=%E2%98%85)](https://github.com/Aloxaf/fzf-tab/stargazers)
- [zsh-vi-mode](https://github.com/jeffreytse/zsh-vi-mode) - Vi/Vim-style modal editing for Zsh with a rich set of keybindings. [![stars](https://img.shields.io/github/stars/jeffreytse/zsh-vi-mode?style=flat-square&label=%E2%98%85)](https://github.com/jeffreytse/zsh-vi-mode/stargazers)
- [bash-completion](https://github.com/scop/bash-completion) - Programmable completion library that supplies Bash completion functions for many common commands. [![stars](https://img.shields.io/github/stars/scop/bash-completion?style=flat-square&label=%E2%98%85)](https://github.com/scop/bash-completion/stargazers)
- [zsh-history-substring-search](https://github.com/zsh-users/zsh-history-substring-search) - Zsh port of Fish history search that matches the current line against shell history with the up and down arrows. [![stars](https://img.shields.io/github/stars/zsh-users/zsh-history-substring-search?style=flat-square&label=%E2%98%85)](https://github.com/zsh-users/zsh-history-substring-search/stargazers)
- [carapace](https://github.com/carapace-sh/carapace) - Multi-shell completion library and generator for CLI tools. [![stars](https://img.shields.io/github/stars/carapace-sh/carapace?style=flat-square&label=%E2%98%85)](https://github.com/carapace-sh/carapace/stargazers)
- [zsh-abbr](https://github.com/olets/zsh-abbr) - Auto-expanding abbreviations for Zsh that behave like aliases at the command line. [![stars](https://img.shields.io/github/stars/olets/zsh-abbr?style=flat-square&label=%E2%98%85)](https://github.com/olets/zsh-abbr/stargazers)

### Prompts and Themes

*Prompt engines and themes that surface Git, runtime, and system context.*

- [starship](https://github.com/starship/starship) - Fast cross-shell prompt written in Rust with a configurable module system. [![stars](https://img.shields.io/github/stars/starship/starship?style=flat-square&label=%E2%98%85)](https://github.com/starship/starship/stargazers)
- [powerlevel10k](https://github.com/romkatv/powerlevel10k) - Fast, highly customizable Zsh prompt with an interactive setup wizard and Git, runtime, and cloud segments. [![stars](https://img.shields.io/github/stars/romkatv/powerlevel10k?style=flat-square&label=%E2%98%85)](https://github.com/romkatv/powerlevel10k/stargazers)
- [oh-my-posh](https://github.com/JanDeDobbeleer/oh-my-posh) - Cross-platform prompt theme engine with a large library of ready-made themes. [![stars](https://img.shields.io/github/stars/JanDeDobbeleer/oh-my-posh?style=flat-square&label=%E2%98%85)](https://github.com/JanDeDobbeleer/oh-my-posh/stargazers)
- [spaceship-prompt](https://github.com/spaceship-prompt/spaceship-prompt) - Minimal, customizable Zsh prompt that surfaces context for Git, runtimes, and cloud tools. [![stars](https://img.shields.io/github/stars/spaceship-prompt/spaceship-prompt?style=flat-square&label=%E2%98%85)](https://github.com/spaceship-prompt/spaceship-prompt/stargazers)
- [pure](https://github.com/sindresorhus/pure) - Minimal, fast Zsh prompt with asynchronous Git status and a clean two-line layout. [![stars](https://img.shields.io/github/stars/sindresorhus/pure?style=flat-square&label=%E2%98%85)](https://github.com/sindresorhus/pure/stargazers)
- [Gogh](https://github.com/Gogh-Co/Gogh) - Collection of terminal color schemes with installers for popular terminal emulators. [![stars](https://img.shields.io/github/stars/Gogh-Co/Gogh?style=flat-square&label=%E2%98%85)](https://github.com/Gogh-Co/Gogh/stargazers)
- [bash-git-prompt](https://github.com/magicmonty/bash-git-prompt) - Informative Bash prompt that surfaces Git repository status and branch details. [![stars](https://img.shields.io/github/stars/magicmonty/bash-git-prompt?style=flat-square&label=%E2%98%85)](https://github.com/magicmonty/bash-git-prompt/stargazers)
- [liquidprompt](https://github.com/liquidprompt/liquidprompt) - Adaptive prompt for Bash and Zsh that shows only relevant context such as Git, jobs, and system load. [![stars](https://img.shields.io/github/stars/liquidprompt/liquidprompt?style=flat-square&label=%E2%98%85)](https://github.com/liquidprompt/liquidprompt/stargazers)
- [tide](https://github.com/IlanCosman/tide) - Configurable Fish prompt with a setup wizard and built-in Git, language, and cloud segments. [![stars](https://img.shields.io/github/stars/IlanCosman/tide?style=flat-square&label=%E2%98%85)](https://github.com/IlanCosman/tide/stargazers)
- [oh-my-git](https://github.com/arialdomartini/oh-my-git) - Opinionated Git prompt for Bash and Zsh with rich repository status display. [![stars](https://img.shields.io/github/stars/arialdomartini/oh-my-git?style=flat-square&label=%E2%98%85)](https://github.com/arialdomartini/oh-my-git/stargazers)
- [bullet-train-oh-my-zsh-theme](https://github.com/caiogondim/bullet-train.zsh) - Powerline-inspired Zsh theme modeled after the bullet-train Vim status line. [![stars](https://img.shields.io/github/stars/caiogondim/bullet-train.zsh?style=flat-square&label=%E2%98%85)](https://github.com/caiogondim/bullet-train.zsh/stargazers)
- [Pure Fish](https://github.com/pure-fish/pure) - Minimal, fast Fish prompt inspired by sindresorhus/pure. [![stars](https://img.shields.io/github/stars/pure-fish/pure?style=flat-square&label=%E2%98%85)](https://github.com/pure-fish/pure/stargazers)

<a href="#contents">↑ Back to contents</a>

## Interactive Tools

*Day-to-day terminal tools for work, navigation, search, and monitoring.*

### Productivity

*Task, note, environment, and everyday command-line helpers.*

- [thefuck](https://github.com/nvbn/thefuck) - Corrects common command-line mistakes by suggesting and applying fixed commands. [![stars](https://img.shields.io/github/stars/nvbn/thefuck?style=flat-square&label=%E2%98%85)](https://github.com/nvbn/thefuck/stargazers)
- [just](https://github.com/casey/just) - Command runner that stores project tasks in a justfile with Makefile-like syntax. [![stars](https://img.shields.io/github/stars/casey/just?style=flat-square&label=%E2%98%85)](https://github.com/casey/just/stargazers)
- [hyperfine](https://github.com/sharkdp/hyperfine) - Command-line benchmarking tool for timing commands accurately. [![stars](https://img.shields.io/github/stars/sharkdp/hyperfine?style=flat-square&label=%E2%98%85)](https://github.com/sharkdp/hyperfine/stargazers)
- [eza](https://github.com/eza-community/eza) - Modern ls replacement with color, icons, tree view, and Git awareness. [![stars](https://img.shields.io/github/stars/eza-community/eza?style=flat-square&label=%E2%98%85)](https://github.com/eza-community/eza/stargazers)
- [cloc](https://github.com/AlDanial/cloc) - Counts lines of code across many languages and reports per-language totals. [![stars](https://img.shields.io/github/stars/AlDanial/cloc?style=flat-square&label=%E2%98%85)](https://github.com/AlDanial/cloc/stargazers)
- [browsh](https://github.com/browsh-org/browsh) - Text-based browser that renders modern web pages in the terminal. [![stars](https://img.shields.io/github/stars/browsh-org/browsh?style=flat-square&label=%E2%98%85)](https://github.com/browsh-org/browsh/stargazers)
- [lsd](https://github.com/lsd-rs/lsd) - Modern ls replacement with colors, icons, tree view, and extra formatting. [![stars](https://img.shields.io/github/stars/lsd-rs/lsd?style=flat-square&label=%E2%98%85)](https://github.com/lsd-rs/lsd/stargazers)
- [direnv](https://github.com/direnv/direnv) - Loads per-directory environment variables automatically when you change directories. [![stars](https://img.shields.io/github/stars/direnv/direnv?style=flat-square&label=%E2%98%85)](https://github.com/direnv/direnv/stargazers)
- [Bash-Snippets](https://github.com/alexanderepstein/Bash-Snippets) - Collection of small Bash utilities for tasks such as weather, currency conversion, and crypto prices. [![stars](https://img.shields.io/github/stars/alexanderepstein/Bash-Snippets?style=flat-square&label=%E2%98%85)](https://github.com/alexanderepstein/Bash-Snippets/stargazers)
- [taskbook](https://github.com/klaudiosinani/taskbook) - Task, board, and note manager that lives in the terminal. [![stars](https://img.shields.io/github/stars/klaudiosinani/taskbook?style=flat-square&label=%E2%98%85)](https://github.com/klaudiosinani/taskbook/stargazers)
- [nb](https://github.com/xwmx/nb) - Command-line and local web notes app with tagging, links, search, and Git sync in a single shell script. [![stars](https://img.shields.io/github/stars/xwmx/nb?style=flat-square&label=%E2%98%85)](https://github.com/xwmx/nb/stargazers)
- [jrnl](https://github.com/jrnl-org/jrnl) - Plain-text journaling tool with tagging and search from the command line. [![stars](https://img.shields.io/github/stars/jrnl-org/jrnl?style=flat-square&label=%E2%98%85)](https://github.com/jrnl-org/jrnl/stargazers)
- [Buku](https://github.com/jarun/buku) - Bookmark manager for the command line with tagging, search, and database storage. [![stars](https://img.shields.io/github/stars/jarun/buku?style=flat-square&label=%E2%98%85)](https://github.com/jarun/buku/stargazers)
- [taskwarrior](https://github.com/GothenburgBitFactory/taskwarrior) - Full-featured command-line todo manager with priorities, reports, and sync. [![stars](https://img.shields.io/github/stars/GothenburgBitFactory/taskwarrior?style=flat-square&label=%E2%98%85)](https://github.com/GothenburgBitFactory/taskwarrior/stargazers)
- [todo.txt-cli](https://github.com/todotxt/todo.txt-cli) - Shell script for creating and managing todo.txt lists from the command line. [![stars](https://img.shields.io/github/stars/todotxt/todo.txt-cli?style=flat-square&label=%E2%98%85)](https://github.com/todotxt/todo.txt-cli/stargazers)
- [xxh](https://github.com/xxh/xxh) - Brings your preferred shell environment to remote machines over SSH. [![stars](https://img.shields.io/github/stars/xxh/xxh?style=flat-square&label=%E2%98%85)](https://github.com/xxh/xxh/stargazers)
- [ledger](https://github.com/ledger/ledger) - Double-entry accounting system driven by plain-text transaction files. [![stars](https://img.shields.io/github/stars/ledger/ledger?style=flat-square&label=%E2%98%85)](https://github.com/ledger/ledger/stargazers)
- [autoenv](https://github.com/hyperupcall/autoenv) - Automatically loads or unloads environment variables when entering or leaving directories. [![stars](https://img.shields.io/github/stars/hyperupcall/autoenv?style=flat-square&label=%E2%98%85)](https://github.com/hyperupcall/autoenv/stargazers)
- [try](https://github.com/binpash/try) - Runs a command in a temporary overlay filesystem so changes can be inspected before touching the live system. [![stars](https://img.shields.io/github/stars/binpash/try?style=flat-square&label=%E2%98%85)](https://github.com/binpash/try/stargazers)
- [pathpicker](https://github.com/meta/PathPicker) - Parses file paths from command output and lets you select them for editing or commands. [![stars](https://img.shields.io/github/stars/meta/PathPicker?style=flat-square&label=%E2%98%85)](https://github.com/meta/PathPicker/stargazers)
- [gcalcli](https://github.com/insanum/gcalcli) - Command-line client for Google Calendar with agenda and event management. [![stars](https://img.shields.io/github/stars/insanum/gcalcli?style=flat-square&label=%E2%98%85)](https://github.com/insanum/gcalcli/stargazers)
- [ddgr](https://github.com/jarun/ddgr) - DuckDuckGo search client for the terminal that can open results interactively. [![stars](https://img.shields.io/github/stars/jarun/ddgr?style=flat-square&label=%E2%98%85)](https://github.com/jarun/ddgr/stargazers)
- [dnote](https://github.com/dnote/dnote) - Command-line notebook with sync, a web interface, and structured notes. [![stars](https://img.shields.io/github/stars/dnote/dnote?style=flat-square&label=%E2%98%85)](https://github.com/dnote/dnote/stargazers)
- [marker](https://github.com/pindexis/marker) - Bookmarks shell commands and makes them easy to recall and reuse. [![stars](https://img.shields.io/github/stars/pindexis/marker?style=flat-square&label=%E2%98%85)](https://github.com/pindexis/marker/stargazers)
- [demo-magic](https://github.com/paxtonhare/demo-magic) - Simulates shell typing so you can write repeatable, self-contained terminal demos. [![stars](https://img.shields.io/github/stars/paxtonhare/demo-magic?style=flat-square&label=%E2%98%85)](https://github.com/paxtonhare/demo-magic/stargazers)
- [dstask](https://github.com/naggie/dstask) - Single-binary todo manager with Git-backed sync and Markdown notes per task. [![stars](https://img.shields.io/github/stars/naggie/dstask?style=flat-square&label=%E2%98%85)](https://github.com/naggie/dstask/stargazers)
- [pass](https://www.passwordstore.org) - GPG-encrypted password store with Git integration and simple shell commands. [![stars](https://img.shields.io/github/stars/zx2c4/password-store?style=flat-square&label=%E2%98%85)](https://github.com/zx2c4/password-store/stargazers)
- [parallel](https://www.gnu.org/software/parallel) - GNU tool for executing shell command lines in parallel from standard input.

### Navigation

*Faster ways to move around the filesystem than plain cd.*

- [zoxide](https://github.com/ajeetdsouza/zoxide) - Fast cd replacement that learns your habits and jumps to frecency-ranked directories. [![stars](https://img.shields.io/github/stars/ajeetdsouza/zoxide?style=flat-square&label=%E2%98%85)](https://github.com/ajeetdsouza/zoxide/stargazers)
- [z](https://github.com/rupa/z) - Classic directory-jumping script that ranks visited paths by frequency and recency. [![stars](https://img.shields.io/github/stars/rupa/z?style=flat-square&label=%E2%98%85)](https://github.com/rupa/z/stargazers)
- [autojump](https://github.com/wting/autojump) - Directory-jumping tool that builds a database of frequently used paths. [![stars](https://img.shields.io/github/stars/wting/autojump?style=flat-square&label=%E2%98%85)](https://github.com/wting/autojump/stargazers)
- [broot](https://github.com/Canop/broot) - Interactive directory tree explorer with fuzzy search and preview. [![stars](https://img.shields.io/github/stars/Canop/broot?style=flat-square&label=%E2%98%85)](https://github.com/Canop/broot/stargazers)
- [z.lua](https://github.com/skywind3000/z.lua) - Lua implementation of fast frecency-based directory jumping for many shells. [![stars](https://img.shields.io/github/stars/skywind3000/z.lua?style=flat-square&label=%E2%98%85)](https://github.com/skywind3000/z.lua/stargazers)
- [enhancd](https://github.com/babarot/enhancd) - Next-generation cd command that lets you filter recent directories interactively. [![stars](https://img.shields.io/github/stars/babarot/enhancd?style=flat-square&label=%E2%98%85)](https://github.com/babarot/enhancd/stargazers)
- [zsh-z](https://github.com/agkozak/zsh-z) - Native Zsh port of z that jumps to frequently visited directories with completion support. [![stars](https://img.shields.io/github/stars/agkozak/zsh-z?style=flat-square&label=%E2%98%85)](https://github.com/agkozak/zsh-z/stargazers)
- [bashmarks](https://github.com/huyng/bashmarks) - Directory bookmarks for Bash with short commands to save and jump to locations. [![stars](https://img.shields.io/github/stars/huyng/bashmarks?style=flat-square&label=%E2%98%85)](https://github.com/huyng/bashmarks/stargazers)
- [jump](https://github.com/gsamokovarov/jump) - Shell-integrated directory jumper that learns navigation habits. [![stars](https://img.shields.io/github/stars/gsamokovarov/jump?style=flat-square&label=%E2%98%85)](https://github.com/gsamokovarov/jump/stargazers)
- [tere](https://github.com/mgunyho/tere) - Interactive terminal file navigator designed as a faster cd-plus-ls. [![stars](https://img.shields.io/github/stars/mgunyho/tere?style=flat-square&label=%E2%98%85)](https://github.com/mgunyho/tere/stargazers)

### File Managers

*Keyboard-driven file browsing and manipulation in the terminal.*

- [yazi](https://github.com/sxyazi/yazi) - Blazing-fast terminal file manager with async operations and previews. [![stars](https://img.shields.io/github/stars/sxyazi/yazi?style=flat-square&label=%E2%98%85)](https://github.com/sxyazi/yazi/stargazers)
- [nnn](https://github.com/jarun/nnn) - Fast terminal file browser with disk usage analysis and desktop integration. [![stars](https://img.shields.io/github/stars/jarun/nnn?style=flat-square&label=%E2%98%85)](https://github.com/jarun/nnn/stargazers)
- [ranger](https://github.com/ranger/ranger) - Console file manager with Vim-style key bindings and previews. [![stars](https://img.shields.io/github/stars/ranger/ranger?style=flat-square&label=%E2%98%85)](https://github.com/ranger/ranger/stargazers)
- [lf](https://github.com/gokcehan/lf) - Terminal file manager written in Go and inspired by ranger. [![stars](https://img.shields.io/github/stars/gokcehan/lf?style=flat-square&label=%E2%98%85)](https://github.com/gokcehan/lf/stargazers)
- [xplr](https://github.com/sayanarijit/xplr) - Hackable, minimal TUI file explorer built for customization. [![stars](https://img.shields.io/github/stars/sayanarijit/xplr?style=flat-square&label=%E2%98%85)](https://github.com/sayanarijit/xplr/stargazers)
- [fff](https://github.com/dylanaraps/fff) - Simple terminal file manager written in Bash with previews and vim-style keybindings. 🗄️ [![stars](https://img.shields.io/github/stars/dylanaraps/fff?style=flat-square&label=%E2%98%85)](https://github.com/dylanaraps/fff/stargazers)

### Search and Find

*Fast text search and file discovery across directory trees.*

- [ripgrep](https://github.com/BurntSushi/ripgrep) - Extremely fast recursive regex search tool that respects gitignore by default. [![stars](https://img.shields.io/github/stars/BurntSushi/ripgrep?style=flat-square&label=%E2%98%85)](https://github.com/BurntSushi/ripgrep/stargazers)
- [fd](https://github.com/sharkdp/fd) - Simple, fast find replacement with sensible defaults and parallel execution. [![stars](https://img.shields.io/github/stars/sharkdp/fd?style=flat-square&label=%E2%98%85)](https://github.com/sharkdp/fd/stargazers)
- [ag](https://github.com/ggreer/the_silver_searcher) - Fast code-aware text search across directory trees, inspired by ack. [![stars](https://img.shields.io/github/stars/ggreer/the_silver_searcher?style=flat-square&label=%E2%98%85)](https://github.com/ggreer/the_silver_searcher/stargazers)
- [fselect](https://github.com/jhspetersson/fselect) - Find files using SQL-like queries from the command line. [![stars](https://img.shields.io/github/stars/jhspetersson/fselect?style=flat-square&label=%E2%98%85)](https://github.com/jhspetersson/fselect/stargazers)

### Fuzzy Finders

*Interactive fuzzy filtering for files, history, and pipelines.*

- [fzf](https://github.com/junegunn/fzf) - Interactive general-purpose fuzzy finder for any list or pipeline. [![stars](https://img.shields.io/github/stars/junegunn/fzf?style=flat-square&label=%E2%98%85)](https://github.com/junegunn/fzf/stargazers)
- [percol](https://github.com/mooz/percol) - Adds interactive filtering to Unix pipes with a Python implementation. [![stars](https://img.shields.io/github/stars/mooz/percol?style=flat-square&label=%E2%98%85)](https://github.com/mooz/percol/stargazers)
- [fzf.fish](https://github.com/PatrickF1/fzf.fish) - Fish plugin that adds fzf-powered search for files, Git branches, directories, and more. [![stars](https://img.shields.io/github/stars/PatrickF1/fzf.fish?style=flat-square&label=%E2%98%85)](https://github.com/PatrickF1/fzf.fish/stargazers)

### History

*Searchable, synced, and context-aware shell history.*

- [atuin](https://github.com/atuinsh/atuin) - Searchable, synced shell history with powerful full-text search. [![stars](https://img.shields.io/github/stars/atuinsh/atuin?style=flat-square&label=%E2%98%85)](https://github.com/atuinsh/atuin/stargazers)
- [mcfly](https://github.com/cantino/mcfly) - Context-aware shell history search that understands commands and directories. [![stars](https://img.shields.io/github/stars/cantino/mcfly?style=flat-square&label=%E2%98%85)](https://github.com/cantino/mcfly/stargazers)
- [hstr](https://github.com/dvorka/hstr) - Interactive Bash history suggestion box with search and management. [![stars](https://img.shields.io/github/stars/dvorka/hstr?style=flat-square&label=%E2%98%85)](https://github.com/dvorka/hstr/stargazers)
- [bashhub](https://github.com/rcaloras/bashhub-client) - Cloud-backed, searchable Bash history client. [![stars](https://img.shields.io/github/stars/rcaloras/bashhub-client?style=flat-square&label=%E2%98%85)](https://github.com/rcaloras/bashhub-client/stargazers)

### Text and Data Processing

*Parse, query, and transform JSON, YAML, CSV, XML, and tabular data.*

- [jq](https://github.com/jqlang/jq) - Command-line JSON processor for slicing, filtering, and transforming data. [![stars](https://img.shields.io/github/stars/jqlang/jq?style=flat-square&label=%E2%98%85)](https://github.com/jqlang/jq/stargazers)
- [fx](https://github.com/antonmedv/fx) - Command-line JSON viewer and processor that supports JavaScript expressions. [![stars](https://img.shields.io/github/stars/antonmedv/fx?style=flat-square&label=%E2%98%85)](https://github.com/antonmedv/fx/stargazers)
- [yq](https://github.com/mikefarah/yq) - Portable YAML processor and query tool for the command line. [![stars](https://img.shields.io/github/stars/mikefarah/yq?style=flat-square&label=%E2%98%85)](https://github.com/mikefarah/yq/stargazers)
- [xsv](https://github.com/BurntSushi/xsv) - Fast CSV toolkit for indexing, querying, and transforming CSV files. 🗄️ [![stars](https://img.shields.io/github/stars/BurntSushi/xsv?style=flat-square&label=%E2%98%85)](https://github.com/BurntSushi/xsv/stargazers)
- [usql](https://github.com/xo/usql) - Universal command-line interface for SQL databases with completion and highlighting. [![stars](https://img.shields.io/github/stars/xo/usql?style=flat-square&label=%E2%98%85)](https://github.com/xo/usql/stargazers)
- [visidata](https://github.com/saulpw/visidata) - Terminal spreadsheet multitool for exploring and editing tabular data. [![stars](https://img.shields.io/github/stars/saulpw/visidata?style=flat-square&label=%E2%98%85)](https://github.com/saulpw/visidata/stargazers)
- [jc](https://github.com/kellyjonbrazil/jc) - Converts common command output and file formats into JSON or YAML. [![stars](https://img.shields.io/github/stars/kellyjonbrazil/jc?style=flat-square&label=%E2%98%85)](https://github.com/kellyjonbrazil/jc/stargazers)
- [dasel](https://github.com/TomWright/dasel) - Queries and modifies JSON, YAML, TOML, and XML with a single selector syntax. [![stars](https://img.shields.io/github/stars/TomWright/dasel?style=flat-square&label=%E2%98%85)](https://github.com/TomWright/dasel/stargazers)
- [jo](https://github.com/jpmens/jo) - Creates JSON objects and arrays from command-line arguments. [![stars](https://img.shields.io/github/stars/jpmens/jo?style=flat-square&label=%E2%98%85)](https://github.com/jpmens/jo/stargazers)
- [xidel](https://github.com/benibela/xidel) - Command-line tool for querying HTML, XML, and JSON with XPath and XQuery. [![stars](https://img.shields.io/github/stars/benibela/xidel?style=flat-square&label=%E2%98%85)](https://github.com/benibela/xidel/stargazers)
- [repren](https://github.com/jlevy/repren) - Search-and-replace and file-renaming utility for multi-file refactors. [![stars](https://img.shields.io/github/stars/jlevy/repren?style=flat-square&label=%E2%98%85)](https://github.com/jlevy/repren/stargazers)
- [xmlstarlet](https://xmlstar.sourceforge.net) - Classic command-line XML formatting, filtering, and manipulation toolkit.

### Pagers and Viewers

*Read files, logs, diffs, and documents without leaving the terminal.*

- [bat](https://github.com/sharkdp/bat) - Cat clone with syntax highlighting, line numbers, and Git integration. [![stars](https://img.shields.io/github/stars/sharkdp/bat?style=flat-square&label=%E2%98%85)](https://github.com/sharkdp/bat/stargazers)
- [delta](https://github.com/dandavison/delta) - Syntax-highlighting pager for Git diffs, grep output, and blame views. [![stars](https://img.shields.io/github/stars/dandavison/delta?style=flat-square&label=%E2%98%85)](https://github.com/dandavison/delta/stargazers)
- [glow](https://github.com/charmbracelet/glow) - Markdown reader that renders documents with styling in the terminal. [![stars](https://img.shields.io/github/stars/charmbracelet/glow?style=flat-square&label=%E2%98%85)](https://github.com/charmbracelet/glow/stargazers)
- [lnav](https://github.com/tstack/lnav) - Advanced log file viewer with navigation, filtering, and SQL queries. [![stars](https://img.shields.io/github/stars/tstack/lnav?style=flat-square&label=%E2%98%85)](https://github.com/tstack/lnav/stargazers)
- [lsix](https://github.com/hackerb9/lsix) - Lists image files in the terminal as thumbnails using sixel graphics. [![stars](https://img.shields.io/github/stars/hackerb9/lsix?style=flat-square&label=%E2%98%85)](https://github.com/hackerb9/lsix/stargazers)
- [rfc](https://github.com/bfontaine/rfc) - Reads RFC documents directly in the terminal. [![stars](https://img.shields.io/github/stars/bfontaine/rfc?style=flat-square&label=%E2%98%85)](https://github.com/bfontaine/rfc/stargazers)

### Git

*Extra Git commands, interactive clients, hooks, and repository tools.*

- [lazygit](https://github.com/jesseduffield/lazygit) - Terminal UI for staging, committing, and navigating Git repositories. [![stars](https://img.shields.io/github/stars/jesseduffield/lazygit?style=flat-square&label=%E2%98%85)](https://github.com/jesseduffield/lazygit/stargazers)
- [git-extras](https://github.com/tj/git-extras) - Collection of Git subcommands for repository summaries, changelogs, REPL use, and other workflows. [![stars](https://img.shields.io/github/stars/tj/git-extras?style=flat-square&label=%E2%98%85)](https://github.com/tj/git-extras/stargazers)
- [pre-commit](https://github.com/pre-commit/pre-commit) - Framework for managing multi-language pre-commit hooks. [![stars](https://img.shields.io/github/stars/pre-commit/pre-commit?style=flat-square&label=%E2%98%85)](https://github.com/pre-commit/pre-commit/stargazers)
- [git-secrets](https://github.com/awslabs/git-secrets) - Scans changes and prevents committing secrets and credentials into Git repositories. [![stars](https://img.shields.io/github/stars/awslabs/git-secrets?style=flat-square&label=%E2%98%85)](https://github.com/awslabs/git-secrets/stargazers)
- [git-quick-stats](https://github.com/git-quick-stats/git-quick-stats) - Reports Git repository statistics such as commit frequency, authors, and branch details. [![stars](https://img.shields.io/github/stars/git-quick-stats/git-quick-stats?style=flat-square&label=%E2%98%85)](https://github.com/git-quick-stats/git-quick-stats/stargazers)
- [forgit](https://github.com/wfxr/forgit) - Interactive Git commands powered by fzf for status, diff, log, stash, and more. [![stars](https://img.shields.io/github/stars/wfxr/forgit?style=flat-square&label=%E2%98%85)](https://github.com/wfxr/forgit/stargazers)
- [overcommit](https://github.com/sds/overcommit) - Configurable Git hook manager with many built-in linters and checks. [![stars](https://img.shields.io/github/stars/sds/overcommit?style=flat-square&label=%E2%98%85)](https://github.com/sds/overcommit/stargazers)
- [git-open](https://github.com/paulirish/git-open) - Opens the current repository page in the browser with a single command. [![stars](https://img.shields.io/github/stars/paulirish/git-open?style=flat-square&label=%E2%98%85)](https://github.com/paulirish/git-open/stargazers)
- [git-fuzzy](https://github.com/bigH/git-fuzzy) - Interactive Git client that uses fzf to browse branches, commits, and files. [![stars](https://img.shields.io/github/stars/bigH/git-fuzzy?style=flat-square&label=%E2%98%85)](https://github.com/bigH/git-fuzzy/stargazers)
- [gibo](https://github.com/simonwhitaker/gibo) - Command-line tool for fetching and managing .gitignore boilerplate files. [![stars](https://img.shields.io/github/stars/simonwhitaker/gibo?style=flat-square&label=%E2%98%85)](https://github.com/simonwhitaker/gibo/stargazers)
- [gita](https://github.com/nosarthur/gita) - Command-line tool for managing multiple Git repositories at once. [![stars](https://img.shields.io/github/stars/nosarthur/gita?style=flat-square&label=%E2%98%85)](https://github.com/nosarthur/gita/stargazers)
- [gitmux](https://github.com/arl/gitmux) - Displays Git status and branch information in the tmux status bar. [![stars](https://img.shields.io/github/stars/arl/gitmux?style=flat-square&label=%E2%98%85)](https://github.com/arl/gitmux/stargazers)

### System Monitoring

*Watch processes, resources, logs, and system health live.*

- [btop](https://github.com/aristocratos/btop) - Modern resource monitor with rich visuals for CPU, memory, disk, and network. [![stars](https://img.shields.io/github/stars/aristocratos/btop?style=flat-square&label=%E2%98%85)](https://github.com/aristocratos/btop/stargazers)
- [glances](https://github.com/nicolargo/glances) - Cross-platform system monitoring tool with a curses interface and client-server mode. [![stars](https://img.shields.io/github/stars/nicolargo/glances?style=flat-square&label=%E2%98%85)](https://github.com/nicolargo/glances/stargazers)
- [neofetch](https://github.com/dylanaraps/neofetch) - Classic Bash system information tool that prints system details beside the distribution logo. 🗄️ [![stars](https://img.shields.io/github/stars/dylanaraps/neofetch?style=flat-square&label=%E2%98%85)](https://github.com/dylanaraps/neofetch/stargazers)
- [goaccess](https://github.com/allinurl/goaccess) - Real-time web log analyzer and interactive terminal report viewer. [![stars](https://img.shields.io/github/stars/allinurl/goaccess?style=flat-square&label=%E2%98%85)](https://github.com/allinurl/goaccess/stargazers)
- [perf-tools](https://github.com/brendangregg/perf-tools) - Collection of shell scripts for Linux performance analysis built on perf_events and ftrace. [![stars](https://img.shields.io/github/stars/brendangregg/perf-tools?style=flat-square&label=%E2%98%85)](https://github.com/brendangregg/perf-tools/stargazers)
- [progress](https://github.com/Xfennec/progress) - Shows progress for running coreutils commands such as cp, rm, and dd. [![stars](https://img.shields.io/github/stars/Xfennec/progress?style=flat-square&label=%E2%98%85)](https://github.com/Xfennec/progress/stargazers)
- [htop](https://github.com/htop-dev/htop) - Interactive process viewer and top replacement with color and scrolling. [![stars](https://img.shields.io/github/stars/htop-dev/htop?style=flat-square&label=%E2%98%85)](https://github.com/htop-dev/htop/stargazers)
- [powertop](https://github.com/fenrus75/powertop) - Battery and power usage analyzer with tuning recommendations. [![stars](https://img.shields.io/github/stars/fenrus75/powertop?style=flat-square&label=%E2%98%85)](https://github.com/fenrus75/powertop/stargazers)
- [atop](https://www.atoptool.nl) - Full-screen ASCII performance monitor reporting all process activity.
- [ncdu](https://dev.yorhel.nl/ncdu) - Ncurses disk usage analyzer for finding large files and directories.

### Networking and HTTP

*HTTP clients, download tools, diagnostics, and tiny servers.*

- [acme.sh](https://github.com/acmesh-official/acme.sh) - Pure shell ACME client for issuing and renewing SSL/TLS certificates. [![stars](https://img.shields.io/github/stars/acmesh-official/acme.sh?style=flat-square&label=%E2%98%85)](https://github.com/acmesh-official/acme.sh/stargazers)
- [aria2](https://github.com/aria2/aria2) - Lightweight multi-protocol download utility supporting HTTP, FTP, and BitTorrent. [![stars](https://img.shields.io/github/stars/aria2/aria2?style=flat-square&label=%E2%98%85)](https://github.com/aria2/aria2/stargazers)
- [httpie](https://github.com/httpie/cli) - User-friendly command-line HTTP client with JSON support and syntax highlighting. [![stars](https://img.shields.io/github/stars/httpie/cli?style=flat-square&label=%E2%98%85)](https://github.com/httpie/cli/stargazers)
- [wttr.in](https://github.com/chubin/wttr.in) - Terminal weather report service usable with a simple curl command. [![stars](https://img.shields.io/github/stars/chubin/wttr.in?style=flat-square&label=%E2%98%85)](https://github.com/chubin/wttr.in/stargazers)
- [testssl.sh](https://github.com/testssl/testssl.sh) - Shell script that tests a server's SSL/TLS support, cipher suites, and known vulnerabilities. [![stars](https://img.shields.io/github/stars/testssl/testssl.sh?style=flat-square&label=%E2%98%85)](https://github.com/testssl/testssl.sh/stargazers)
- [xh](https://github.com/ducaale/xh) - Fast and friendly HTTP client inspired by HTTPie. [![stars](https://img.shields.io/github/stars/ducaale/xh?style=flat-square&label=%E2%98%85)](https://github.com/ducaale/xh/stargazers)
- [HTTPLab](https://github.com/qustavo/httplab) - Interactive web server for inspecting HTTP requests and forging responses. [![stars](https://img.shields.io/github/stars/qustavo/httplab?style=flat-square&label=%E2%98%85)](https://github.com/qustavo/httplab/stargazers)
- [mtr](https://github.com/traviscross/mtr) - Network diagnostic tool combining traceroute and ping into one display.
- [resty](https://github.com/micha/resty) - Command-line REST client built for pipelines in Bash and Zsh. [![stars](https://img.shields.io/github/stars/micha/resty?style=flat-square&label=%E2%98%85)](https://github.com/micha/resty/stargazers)
- [shell2http](https://github.com/msoap/shell2http) - HTTP server that exposes shell commands as endpoints for prototyping and remote control. [![stars](https://img.shields.io/github/stars/msoap/shell2http?style=flat-square&label=%E2%98%85)](https://github.com/msoap/shell2http/stargazers)
- [bmon](https://github.com/Jafaral/bmon) - Real-time network bandwidth monitor and rate estimator. [![stars](https://img.shields.io/github/stars/Jafaral/bmon?style=flat-square&label=%E2%98%85)](https://github.com/Jafaral/bmon/stargazers)
- [prettyping](https://github.com/denilsonsa/prettyping) - Wrapper around ping that produces compact, colorful, easier-to-read output. [![stars](https://img.shields.io/github/stars/denilsonsa/prettyping?style=flat-square&label=%E2%98%85)](https://github.com/denilsonsa/prettyping/stargazers)

### Multimedia

*Audio, video, image, and PDF tools driven from the command line.*

- [yt-dlp](https://github.com/yt-dlp/yt-dlp) - Feature-rich fork of youtube-dl for downloading video and audio from many sites. [![stars](https://img.shields.io/github/stars/yt-dlp/yt-dlp?style=flat-square&label=%E2%98%85)](https://github.com/yt-dlp/yt-dlp/stargazers)
- [mpv](https://github.com/mpv-player/mpv) - Cross-platform media player with extensive format support and scripting options. [![stars](https://img.shields.io/github/stars/mpv-player/mpv?style=flat-square&label=%E2%98%85)](https://github.com/mpv-player/mpv/stargazers)
- [Beets](https://github.com/beetbox/beets) - Music library manager and tagger that organizes collections with MusicBrainz metadata. [![stars](https://img.shields.io/github/stars/beetbox/beets?style=flat-square&label=%E2%98%85)](https://github.com/beetbox/beets/stargazers)
- [cmus](https://github.com/cmus/cmus) - Cross-platform console audio player with a fast, keyboard-driven interface. [![stars](https://img.shields.io/github/stars/cmus/cmus?style=flat-square&label=%E2%98%85)](https://github.com/cmus/cmus/stargazers)
- [editly](https://github.com/mifi/editly) - Programmatic command-line video editor with declarative JSON timelines. [![stars](https://img.shields.io/github/stars/mifi/editly?style=flat-square&label=%E2%98%85)](https://github.com/mifi/editly/stargazers)
- [imgp](https://github.com/jarun/imgp) - Blazing-fast batch image resizer and rotator. [![stars](https://img.shields.io/github/stars/jarun/imgp?style=flat-square&label=%E2%98%85)](https://github.com/jarun/imgp/stargazers)
- [sejda](https://github.com/torakiki/sejda) - Command-line PDF manipulation for splitting, merging, rotating, and extracting text. [![stars](https://img.shields.io/github/stars/torakiki/sejda?style=flat-square&label=%E2%98%85)](https://github.com/torakiki/sejda/stargazers)

### Terminal Multiplexers

*Persistent sessions, panes, and workspaces that outlive the terminal.*

- [tmux](https://github.com/tmux/tmux) - Terminal multiplexer for persistent sessions, windows, and panes. [![stars](https://img.shields.io/github/stars/tmux/tmux?style=flat-square&label=%E2%98%85)](https://github.com/tmux/tmux/stargazers)
- [zellij](https://github.com/zellij-org/zellij) - Terminal workspace with layouts, panes, and session management. [![stars](https://img.shields.io/github/stars/zellij-org/zellij?style=flat-square&label=%E2%98%85)](https://github.com/zellij-org/zellij/stargazers)
- [.tmux](https://github.com/gpakosz/.tmux) - Self-contained, pretty tmux configuration with sensible defaults and powerline-style theming. [![stars](https://img.shields.io/github/stars/gpakosz/.tmux?style=flat-square&label=%E2%98%85)](https://github.com/gpakosz/.tmux/stargazers)
- [tpm](https://github.com/tmux-plugins/tpm) - Plugin manager for tmux that installs and updates plugins listed in .tmux.conf. [![stars](https://img.shields.io/github/stars/tmux-plugins/tpm?style=flat-square&label=%E2%98%85)](https://github.com/tmux-plugins/tpm/stargazers)
- [tmux-resurrect](https://github.com/tmux-plugins/tmux-resurrect) - Saves and restores tmux sessions, windows, and panes across restarts. [![stars](https://img.shields.io/github/stars/tmux-plugins/tmux-resurrect?style=flat-square&label=%E2%98%85)](https://github.com/tmux-plugins/tmux-resurrect/stargazers)
- [tmux-continuum](https://github.com/tmux-plugins/tmux-continuum) - Continuously saves tmux environments and restores them automatically when tmux starts. [![stars](https://img.shields.io/github/stars/tmux-plugins/tmux-continuum?style=flat-square&label=%E2%98%85)](https://github.com/tmux-plugins/tmux-continuum/stargazers)
- [tmux-sensible](https://github.com/tmux-plugins/tmux-sensible) - Basic tmux settings that most users can agree on. [![stars](https://img.shields.io/github/stars/tmux-plugins/tmux-sensible?style=flat-square&label=%E2%98%85)](https://github.com/tmux-plugins/tmux-sensible/stargazers)
- [tmux-xpanes](https://github.com/greymd/tmux-xpanes) - Creates tmux panes from command output so commands can run in parallel. [![stars](https://img.shields.io/github/stars/greymd/tmux-xpanes?style=flat-square&label=%E2%98%85)](https://github.com/greymd/tmux-xpanes/stargazers)
- [byobu](https://github.com/dustinkirkland/byobu) - Text-based window manager and shell multiplexer with integrated status bars. [![stars](https://img.shields.io/github/stars/dustinkirkland/byobu?style=flat-square&label=%E2%98%85)](https://github.com/dustinkirkland/byobu/stargazers)
- [screen](https://www.gnu.org/software/screen) - GNU terminal multiplexer and session manager.

### Fun

*Games, clocks, sparklines, and other terminal delights.*

- [ticker](https://github.com/achannarasappa/ticker) - Terminal stock and crypto ticker with live prices and position tracking. [![stars](https://img.shields.io/github/stars/achannarasappa/ticker?style=flat-square&label=%E2%98%85)](https://github.com/achannarasappa/ticker/stargazers)
- [spark](https://github.com/holman/spark) - Generates sparkline charts from numbers piped on the command line. [![stars](https://img.shields.io/github/stars/holman/spark?style=flat-square&label=%E2%98%85)](https://github.com/holman/spark/stargazers)
- [carbon-now-cli](https://github.com/mixn/carbon-now-cli) - Generates shareable images of code from the terminal. [![stars](https://img.shields.io/github/stars/mixn/carbon-now-cli?style=flat-square&label=%E2%98%85)](https://github.com/mixn/carbon-now-cli/stargazers)
- [hollywood](https://github.com/dustinkirkland/hollywood) - Terminal screensaver that floods the screen with movie-hacker technobabble. [![stars](https://img.shields.io/github/stars/dustinkirkland/hollywood?style=flat-square&label=%E2%98%85)](https://github.com/dustinkirkland/hollywood/stargazers)
- [pipes.sh](https://github.com/pipeseroni/pipes.sh) - Animated pipes terminal screensaver. [![stars](https://img.shields.io/github/stars/pipeseroni/pipes.sh?style=flat-square&label=%E2%98%85)](https://github.com/pipeseroni/pipes.sh/stargazers)
- [hyfetch](https://github.com/hykilpikonna/hyfetch) - Neofetch fork that displays LGBTQ+ pride flags. [![stars](https://img.shields.io/github/stars/hykilpikonna/hyfetch?style=flat-square&label=%E2%98%85)](https://github.com/hykilpikonna/hyfetch/stargazers)
- [emojify](https://github.com/mrowa44/emojify) - Replaces emoji codes in text with actual emoji characters. [![stars](https://img.shields.io/github/stars/mrowa44/emojify?style=flat-square&label=%E2%98%85)](https://github.com/mrowa44/emojify/stargazers)
- [arttime](https://github.com/poetaman/arttime) - Terminal clock and timer blended with ASCII and text art. [![stars](https://img.shields.io/github/stars/poetaman/arttime?style=flat-square&label=%E2%98%85)](https://github.com/poetaman/arttime/stargazers)
- [bash2048](https://github.com/JosefZIla/bash2048) - Terminal-based 2048 puzzle game written in Bash. [![stars](https://img.shields.io/github/stars/JosefZIla/bash2048?style=flat-square&label=%E2%98%85)](https://github.com/JosefZIla/bash2048/stargazers)
- [piu-piu](https://github.com/vaniacer/piu-piu-SH) - Horizontal scrolling shooter game written in Bash with multiplayer mode. [![stars](https://img.shields.io/github/stars/vaniacer/piu-piu-SH?style=flat-square&label=%E2%98%85)](https://github.com/vaniacer/piu-piu-SH/stargazers)
- [nudoku](https://github.com/jubalh/nudoku) - Ncurses-based Sudoku game for the terminal. [![stars](https://img.shields.io/github/stars/jubalh/nudoku?style=flat-square&label=%E2%98%85)](https://github.com/jubalh/nudoku/stargazers)
- [tty-solitaire](https://github.com/mpereira/tty-solitaire) - Terminal solitaire card game. [![stars](https://img.shields.io/github/stars/mpereira/tty-solitaire?style=flat-square&label=%E2%98%85)](https://github.com/mpereira/tty-solitaire/stargazers)

<a href="#contents">↑ Back to contents</a>

## Shell Scripting

*Write, test, package, and manage shell scripts and environments.*

### Libraries and Frameworks

*Argument parsing, templating, and structure for serious shell scripts.*

- [bash-oo-framework](https://github.com/niieani/bash-oo-framework) - Modern object-oriented standard library and framework for Bash. [![stars](https://img.shields.io/github/stars/niieani/bash-oo-framework?style=flat-square&label=%E2%98%85)](https://github.com/niieani/bash-oo-framework/stargazers)
- [bashly](https://github.com/bashly-framework/bashly) - Bash CLI framework and generator for building command-line tools from YAML. [![stars](https://img.shields.io/github/stars/bashly-framework/bashly?style=flat-square&label=%E2%98%85)](https://github.com/bashly-framework/bashly/stargazers)
- [bash3boilerplate](https://github.com/kvz/bash3boilerplate) - Template for writing safer, well-structured Bash scripts with logging and error handling. [![stars](https://img.shields.io/github/stars/kvz/bash3boilerplate?style=flat-square&label=%E2%98%85)](https://github.com/kvz/bash3boilerplate/stargazers)
- [modernish](https://github.com/modernish/modernish) - Portable library for writing robust POSIX shell programs with a modern feature set. [![stars](https://img.shields.io/github/stars/modernish/modernish?style=flat-square&label=%E2%98%85)](https://github.com/modernish/modernish/stargazers)
- [mo](https://github.com/tests-always-included/mo) - Mustache templating engine implemented in pure Bash. [![stars](https://img.shields.io/github/stars/tests-always-included/mo?style=flat-square&label=%E2%98%85)](https://github.com/tests-always-included/mo/stargazers)
- [getoptions](https://github.com/ko1nksm/getoptions) - Elegant option and argument parser for POSIX shell scripts. [![stars](https://img.shields.io/github/stars/ko1nksm/getoptions?style=flat-square&label=%E2%98%85)](https://github.com/ko1nksm/getoptions/stargazers)
- [docopts](https://github.com/docopt/docopts) - Shell interpreter for docopt that parses arguments from a usage description. [![stars](https://img.shields.io/github/stars/docopt/docopts?style=flat-square&label=%E2%98%85)](https://github.com/docopt/docopts/stargazers)
- [shdoc](https://github.com/reconquest/shdoc) - Generates Markdown documentation from structured comments in shell scripts. [![stars](https://img.shields.io/github/stars/reconquest/shdoc?style=flat-square&label=%E2%98%85)](https://github.com/reconquest/shdoc/stargazers)
- [shdotenv](https://github.com/ko1nksm/shdotenv) - Loads .env files into shell scripts with support for POSIX and multiple file syntaxes. [![stars](https://img.shields.io/github/stars/ko1nksm/shdotenv?style=flat-square&label=%E2%98%85)](https://github.com/ko1nksm/shdotenv/stargazers)
- [esh](https://github.com/jirutka/esh) - Simple templating engine embedded in shell scripts that expands variables and shell blocks. [![stars](https://img.shields.io/github/stars/jirutka/esh?style=flat-square&label=%E2%98%85)](https://github.com/jirutka/esh/stargazers)

### Testing and Linting

*Static analysis, formatting, and test frameworks for shell code.*

- [shellcheck](https://github.com/koalaman/shellcheck) - Static analysis tool that catches bugs and portability issues in shell scripts. [![stars](https://img.shields.io/github/stars/koalaman/shellcheck?style=flat-square&label=%E2%98%85)](https://github.com/koalaman/shellcheck/stargazers)
- [shfmt](https://github.com/mvdan/sh) - Shell parser, formatter, and interpreter with a built-in formatter. [![stars](https://img.shields.io/github/stars/mvdan/sh?style=flat-square&label=%E2%98%85)](https://github.com/mvdan/sh/stargazers)
- [bats](https://github.com/bats-core/bats-core) - Bash Automated Testing System for writing and running shell tests. [![stars](https://img.shields.io/github/stars/bats-core/bats-core?style=flat-square&label=%E2%98%85)](https://github.com/bats-core/bats-core/stargazers)
- [bash-language-server](https://github.com/bash-lsp/bash-language-server) - Language server providing completion, diagnostics, and navigation for Bash scripts. [![stars](https://img.shields.io/github/stars/bash-lsp/bash-language-server?style=flat-square&label=%E2%98%85)](https://github.com/bash-lsp/bash-language-server/stargazers)
- [shunit2](https://github.com/kward/shunit2) - XUnit-style unit test framework for Bourne-based shell scripts. [![stars](https://img.shields.io/github/stars/kward/shunit2?style=flat-square&label=%E2%98%85)](https://github.com/kward/shunit2/stargazers)
- [shellspec](https://github.com/shellspec/shellspec) - Full-featured BDD testing framework for POSIX shells and Bash, Zsh, and ksh. [![stars](https://img.shields.io/github/stars/shellspec/shellspec?style=flat-square&label=%E2%98%85)](https://github.com/shellspec/shellspec/stargazers)
- [sharness](https://github.com/felipec/sharness) - Shell library for testing command-line tools the way Git tests itself. [![stars](https://img.shields.io/github/stars/felipec/sharness?style=flat-square&label=%E2%98%85)](https://github.com/felipec/sharness/stargazers)

### Package and Version Managers

*Switch language and tool versions per project without the friction.*

- [nvm](https://github.com/nvm-sh/nvm) - POSIX shell script for installing and switching between Node.js versions. [![stars](https://img.shields.io/github/stars/nvm-sh/nvm?style=flat-square&label=%E2%98%85)](https://github.com/nvm-sh/nvm/stargazers)
- [pyenv](https://github.com/pyenv/pyenv) - Manages multiple Python versions per project by shimming python and related commands. [![stars](https://img.shields.io/github/stars/pyenv/pyenv?style=flat-square&label=%E2%98%85)](https://github.com/pyenv/pyenv/stargazers)
- [mise](https://github.com/jdx/mise) - Dev tool, environment variable, and task manager for polyglot projects. [![stars](https://img.shields.io/github/stars/jdx/mise?style=flat-square&label=%E2%98%85)](https://github.com/jdx/mise/stargazers)
- [asdf](https://github.com/asdf-vm/asdf) - Single version manager for many languages and tools through plugins. [![stars](https://img.shields.io/github/stars/asdf-vm/asdf?style=flat-square&label=%E2%98%85)](https://github.com/asdf-vm/asdf/stargazers)
- [rbenv](https://github.com/rbenv/rbenv) - Manages Ruby versions with per-project version files. [![stars](https://img.shields.io/github/stars/rbenv/rbenv?style=flat-square&label=%E2%98%85)](https://github.com/rbenv/rbenv/stargazers)
- [sdkman-cli](https://github.com/sdkman/sdkman-cli) - Manages versions of SDKs such as Java, Gradle, Kotlin, and Maven through a shell CLI. [![stars](https://img.shields.io/github/stars/sdkman/sdkman-cli?style=flat-square&label=%E2%98%85)](https://github.com/sdkman/sdkman-cli/stargazers)
- [jenv](https://github.com/jenv/jenv) - Manages Java versions on the command line. [![stars](https://img.shields.io/github/stars/jenv/jenv?style=flat-square&label=%E2%98%85)](https://github.com/jenv/jenv/stargazers)
- [tfenv](https://github.com/tfutils/tfenv) - Terraform version manager that switches Terraform versions per project. [![stars](https://img.shields.io/github/stars/tfutils/tfenv?style=flat-square&label=%E2%98%85)](https://github.com/tfutils/tfenv/stargazers)
- [nvm.fish](https://github.com/jorgebucaran/nvm.fish) - Simple Node.js version manager written for Fish. [![stars](https://img.shields.io/github/stars/jorgebucaran/nvm.fish?style=flat-square&label=%E2%98%85)](https://github.com/jorgebucaran/nvm.fish/stargazers)

### Dotfiles

*Dotfile managers and reference setups for reproducible home directories.*

- [Mathias Bynens dotfiles](https://github.com/mathiasbynens/dotfiles) - Widely copied macOS dotfiles with sensible defaults and a bootstrap script. [![stars](https://img.shields.io/github/stars/mathiasbynens/dotfiles?style=flat-square&label=%E2%98%85)](https://github.com/mathiasbynens/dotfiles/stargazers)
- [mackup](https://github.com/lra/mackup) - Keeps application settings in sync across machines via your cloud storage. [![stars](https://img.shields.io/github/stars/lra/mackup?style=flat-square&label=%E2%98%85)](https://github.com/lra/mackup/stargazers)
- [thoughtbot dotfiles](https://github.com/thoughtbot/dotfiles) - Shared Vim, Zsh, Git, and tmux configuration from thoughtbot, installable with a bootstrap script. [![stars](https://img.shields.io/github/stars/thoughtbot/dotfiles?style=flat-square&label=%E2%98%85)](https://github.com/thoughtbot/dotfiles/stargazers)
- [Holman dotfiles](https://github.com/holman/dotfiles) - Influential dotfiles repo organized by topic, with a script that symlinks each topic's files into place. [![stars](https://img.shields.io/github/stars/holman/dotfiles?style=flat-square&label=%E2%98%85)](https://github.com/holman/dotfiles/stargazers)
- [yadm](https://github.com/yadm-dev/yadm) - Git-based dotfile manager with encryption, alternates, and bootstrapping. [![stars](https://img.shields.io/github/stars/yadm-dev/yadm?style=flat-square&label=%E2%98%85)](https://github.com/yadm-dev/yadm/stargazers)
- [vcsh](https://github.com/RichiH/vcsh) - Version-controls home-directory configuration files using Git repositories and an init hook. [![stars](https://img.shields.io/github/stars/RichiH/vcsh?style=flat-square&label=%E2%98%85)](https://github.com/RichiH/vcsh/stargazers)
- [homeshick](https://github.com/andsens/homeshick) - Git-based dotfiles synchronizer written in Bash. [![stars](https://img.shields.io/github/stars/andsens/homeshick?style=flat-square&label=%E2%98%85)](https://github.com/andsens/homeshick/stargazers)
- [dotdrop](https://github.com/deadc0de6/dotdrop) - Dotfile manager that deploys one configuration to many hosts. [![stars](https://img.shields.io/github/stars/deadc0de6/dotdrop?style=flat-square&label=%E2%98%85)](https://github.com/deadc0de6/dotdrop/stargazers)
- [shallow-backup](https://github.com/alichtman/shallow-backup) - Creates lightweight backups and documentation of installed packages and dotfiles. [![stars](https://img.shields.io/github/stars/alichtman/shallow-backup?style=flat-square&label=%E2%98%85)](https://github.com/alichtman/shallow-backup/stargazers)

<a href="#contents">↑ Back to contents</a>

## Learning

*Guides, books, cheat sheets, and games for levelling up at the shell.*

### Guides and References

*Field guides, manuals, and wikis worth bookmarking.*

- [The Art of Command Line](https://github.com/jlevy/the-art-of-command-line) - Concise, widely read guide to command-line fluency and productivity. [![stars](https://img.shields.io/github/stars/jlevy/the-art-of-command-line?style=flat-square&label=%E2%98%85)](https://github.com/jlevy/the-art-of-command-line/stargazers)
- [pure-bash-bible](https://github.com/dylanaraps/pure-bash-bible) - Book of pure Bash alternatives to external commands. 🗄️ [![stars](https://img.shields.io/github/stars/dylanaraps/pure-bash-bible?style=flat-square&label=%E2%98%85)](https://github.com/dylanaraps/pure-bash-bible/stargazers)
- [Learn Bash](https://github.com/Idnan/bash-guide) - Practical guide covering Bash basics through scripting techniques. [![stars](https://img.shields.io/github/stars/Idnan/bash-guide?style=flat-square&label=%E2%98%85)](https://github.com/Idnan/bash-guide/stargazers)
- [Command-line-text-processing](https://github.com/learnbyexample/Command-line-text-processing) - Guide to command-line text processing covering grep, sed, awk, sort, and more. 🗄️ [![stars](https://img.shields.io/github/stars/learnbyexample/Command-line-text-processing?style=flat-square&label=%E2%98%85)](https://github.com/learnbyexample/Command-line-text-processing/stargazers)
- [pure-sh-bible](https://github.com/dylanaraps/pure-sh-bible) - Book of pure POSIX sh alternatives to external commands. 🗄️ [![stars](https://img.shields.io/github/stars/dylanaraps/pure-sh-bible?style=flat-square&label=%E2%98%85)](https://github.com/dylanaraps/pure-sh-bible/stargazers)
- [Bash Hackers Wiki](https://web.archive.org/web/20230406205817/https://wiki.bash-hackers.org) - Community wiki documenting Bash features, pitfalls, and advanced techniques.
- [Bash Official Reference Manual](https://www.gnu.org/savannah-checkouts/gnu/bash/manual/bash.html) - Official GNU Bash reference manual covering syntax, built-ins, and expansions.
- [Google's Shell Style Guide](https://google.github.io/styleguide/shellguide.html) - Google's style recommendations for writing maintainable shell scripts.
- [Shell Field Guide](https://raimonster.com/scripting-field-guide) - Field-tested guide to shell scripting and command-line work.
- [TLDP Bash Programming Intro](https://tldp.org/HOWTO/Bash-Prog-Intro-HOWTO.html) - Introductory TLDP guide to Bash programming and shell scripting.
- [Unofficial Bash Strict Mode](https://redsymbol.net/articles/unofficial-bash-strict-mode) - Influential article explaining a safer set of Bash options and practices.
- [Wooledge's Bash wiki](https://mywiki.wooledge.org) - Long-running wiki with the Bash Guide, Bash FAQ, and Bash Pitfalls.

### Books

*Book-length treatments of Bash and the command line.*

- [Learning Modern Linux](https://github.com/mhausenblas/modern-linux.info) - Companion site for the Learning Modern Linux book, covering the Linux command line and system internals. [![stars](https://img.shields.io/github/stars/mhausenblas/modern-linux.info?style=flat-square&label=%E2%98%85)](https://github.com/mhausenblas/modern-linux.info/stargazers)
- [TLDP Advanced Bash Scripting Guide](https://tldp.org/LDP/abs/html) - Comprehensive book-length guide to Bash scripting with many examples.
- [Wikibooks Bash Shell Scripting](https://en.wikibooks.org/wiki/Bash_Shell_Scripting) - Collaborative wiki-based book covering Bash from basics to advanced topics.

### Cheat Sheets

*Quick-reference examples and explainers for everyday commands.*

- [navi](https://github.com/denisidoro/navi) - Interactive command-line cheatsheet browser that integrates with fzf. [![stars](https://img.shields.io/github/stars/denisidoro/navi?style=flat-square&label=%E2%98%85)](https://github.com/denisidoro/navi/stargazers)
- [explainshell](https://github.com/idank/explainshell) - Explains command-line options by matching arguments to manual pages. [![stars](https://img.shields.io/github/stars/idank/explainshell?style=flat-square&label=%E2%98%85)](https://github.com/idank/explainshell/stargazers)
- [awesome-cheatsheets](https://github.com/skywind3000/awesome-cheatsheets) - Chinese-language collection of cheat sheets for programming languages, frameworks, and CLI tools. [![stars](https://img.shields.io/github/stars/skywind3000/awesome-cheatsheets?style=flat-square&label=%E2%98%85)](https://github.com/skywind3000/awesome-cheatsheets/stargazers)
- [tealdeer](https://github.com/tealdeer-rs/tealdeer) - Fast tldr client providing practical command examples. [![stars](https://img.shields.io/github/stars/tealdeer-rs/tealdeer?style=flat-square&label=%E2%98%85)](https://github.com/tealdeer-rs/tealdeer/stargazers)
- [cheatsheets](https://github.com/cheat/cheatsheets) - Community-sourced cheat sheets designed for the cheat command. [![stars](https://img.shields.io/github/stars/cheat/cheatsheets?style=flat-square&label=%E2%98%85)](https://github.com/cheat/cheatsheets/stargazers)

### Interactive Learning

*Tutorials and games that teach by doing.*

- [githug](https://github.com/Gazler/githug) - Game that teaches Git workflows through interactive levels and challenges. [![stars](https://img.shields.io/github/stars/Gazler/githug?style=flat-square&label=%E2%98%85)](https://github.com/Gazler/githug/stargazers)
- [GameShell](https://github.com/phyver/GameShell) - Game that teaches standard Unix commands through shell challenges. [![stars](https://img.shields.io/github/stars/phyver/GameShell?style=flat-square&label=%E2%98%85)](https://github.com/phyver/GameShell/stargazers)
- [bash-dungeon](https://github.com/wolandark/bash-dungeon) - Educational dungeon crawler played in the shell. [![stars](https://img.shields.io/github/stars/wolandark/bash-dungeon?style=flat-square&label=%E2%98%85)](https://github.com/wolandark/bash-dungeon/stargazers)
- [Learn Enough Command Line to Be Dangerous](https://www.learnenough.com/command-line-tutorial/basics) - Hands-on tutorial series for learning command-line fundamentals.

<a href="#contents">↑ Back to contents</a>

## Desktop Shells (Wayland)

*Graphical shells for Wayland compositors — panels, launchers, and widgets, not command-line shells.*

### Wayland Shells

*Complete desktop shells built on modern Wayland toolkits.*

- [Caelestia Shell](https://github.com/caelestia-dots/shell) - Fluid, morphing Wayland desktop shell built with Quickshell for Hyprland-centred setups. [![stars](https://img.shields.io/github/stars/caelestia-dots/shell?style=flat-square&label=%E2%98%85)](https://github.com/caelestia-dots/shell/stargazers)
- [Noctalia](https://github.com/noctalia-dev/noctalia) - Sleek, customizable Wayland desktop shell built with Quickshell for Hyprland, Niri and Sway setups. [![stars](https://img.shields.io/github/stars/noctalia-dev/noctalia?style=flat-square&label=%E2%98%85)](https://github.com/noctalia-dev/noctalia/stargazers)
- [Dux Shell (DankMaterialShell)](https://github.com/duxlabs-dev/dux-shell) - Wayland desktop shell in Qt Quick and Go with bar, lock screen, launcher, and notifications. [![stars](https://img.shields.io/github/stars/duxlabs-dev/dux-shell?style=flat-square&label=%E2%98%85)](https://github.com/duxlabs-dev/dux-shell/stargazers)
- [Ax-Shell](https://github.com/Axenide/Ax-Shell) - Hackable Hyprland desktop shell built on the Fabric Python framework. 🗄️ [![stars](https://img.shields.io/github/stars/Axenide/Ax-Shell?style=flat-square&label=%E2%98%85)](https://github.com/Axenide/Ax-Shell/stargazers)
- [Nucleus Shell](https://github.com/nucleus-hq/nucleus-shell) - Modular Wayland desktop shell with composable panels, launchers, and widgets in QML, C++, and JavaScript. [![stars](https://img.shields.io/github/stars/nucleus-hq/nucleus-shell?style=flat-square&label=%E2%98%85)](https://github.com/nucleus-hq/nucleus-shell/stargazers)
- [Modus](https://github.com/S4NKALP/Modus) - Modular, extensible Hyprland desktop shell written with the Fabric framework. [![stars](https://img.shields.io/github/stars/S4NKALP/Modus?style=flat-square&label=%E2%98%85)](https://github.com/S4NKALP/Modus/stargazers)

### Shell Frameworks

*Frameworks for building your own Wayland desktop shell.*

- [Quickshell](https://github.com/quickshell-mirror/quickshell) - QtQuick toolkit for building Wayland and X11 desktop shells with panels, widgets and notifications. [![stars](https://img.shields.io/github/stars/quickshell-mirror/quickshell?style=flat-square&label=%E2%98%85)](https://github.com/quickshell-mirror/quickshell/stargazers)
- [AGS](https://github.com/Aylur/ags) - GJS and GTK framework for building Wayland desktop shells with panels and widgets. [![stars](https://img.shields.io/github/stars/Aylur/ags?style=flat-square&label=%E2%98%85)](https://github.com/Aylur/ags/stargazers)
- [Fabric](https://github.com/Fabric-Development/fabric) - Python framework for building desktop widgets and Wayland shells, used by Ax-Shell and Modus. [![stars](https://img.shields.io/github/stars/Fabric-Development/fabric?style=flat-square&label=%E2%98%85)](https://github.com/Fabric-Development/fabric/stargazers)

<a href="#contents">↑ Back to contents</a>

## Related Lists

*Neighbouring awesome lists for terminal tools and specific shells.*

- [awesome-awesomeness](https://github.com/bayandin/awesome-awesomeness) - Broad meta-list of curated awesome lists. [![stars](https://img.shields.io/github/stars/bayandin/awesome-awesomeness?style=flat-square&label=%E2%98%85)](https://github.com/bayandin/awesome-awesomeness/stargazers)
- [awesome-cli-apps](https://github.com/agarrharr/awesome-cli-apps) - Curated list of command-line applications across many categories. 🗄️ [![stars](https://img.shields.io/github/stars/agarrharr/awesome-cli-apps?style=flat-square&label=%E2%98%85)](https://github.com/agarrharr/awesome-cli-apps/stargazers)
- [awesome-zsh-plugins](https://github.com/unixorn/awesome-zsh-plugins) - Comprehensive directory of Zsh frameworks, plugins, themes, and tutorials. [![stars](https://img.shields.io/github/stars/unixorn/awesome-zsh-plugins?style=flat-square&label=%E2%98%85)](https://github.com/unixorn/awesome-zsh-plugins/stargazers)
- [terminals-are-sexy](https://github.com/k4m4/terminals-are-sexy) - Curated list of terminal frameworks, plugins, and CLI resources. [![stars](https://img.shields.io/github/stars/k4m4/terminals-are-sexy?style=flat-square&label=%E2%98%85)](https://github.com/k4m4/terminals-are-sexy/stargazers)
- [awesome-bash](https://github.com/awesome-lists/awesome-bash) - Curated list of Bash scripts, libraries, and learning resources. [![stars](https://img.shields.io/github/stars/awesome-lists/awesome-bash?style=flat-square&label=%E2%98%85)](https://github.com/awesome-lists/awesome-bash/stargazers)
- [awsm.fish](https://github.com/jorgebucaran/awsm.fish) - Curated collection of Fish prompts, plugins, and resources. [![stars](https://img.shields.io/github/stars/jorgebucaran/awsm.fish?style=flat-square&label=%E2%98%85)](https://github.com/jorgebucaran/awsm.fish/stargazers)

<a href="#contents">↑ Back to contents</a>

Generated from `data/entries.json` by `scripts/build.ts`. Do not edit this file by hand; edit the data and rebuild. See `contributing.md` for the entry format.
