# jekyll-calconnect

A Jekyll theme gem for CalConnect documentation sites. Provides semantic HTML
layouts, AsciiDoc and Markdown content support, and optional Vite + Tailwind CSS
integration.

## Features

- **Semantic HTML** - Clean, accessible markup with BEM class naming
- **Dark Mode** - Built-in theme toggle with system preference detection
- **AsciiDoc & Markdown** - Full support for both content formats
- **Responsive Design** - Mobile-first approach with sidebar navigation
- **Tailwind CSS 4** - Optional integration for modern styling
- **Extensible** - Override any component in your site

## Installation

Add this line to your Jekyll site's Gemfile:

```ruby
gem "jekyll-calconnect", "~> 1.0"
```

And add this line to your Jekyll site's `_config.yml`:

```yaml
theme: jekyll-calconnect
```

Then execute:

```bash
$ bundle install
```

Or install it yourself as:

```bash
$ gem install jekyll-calconnect
```

## Usage

### Basic Configuration

```yaml
# _config.yml
theme: jekyll-calconnect

collections:
  pages:
    output: true
    permalink: /:path/
  appendixes:
    output: true
    permalink: /Appendix/:path/

calconnect:
  logo: /assets/images/logo.svg
  organization_name: CalConnect
  dark_mode: true
```

### Page Front Matter

```yaml
---
layout: default
title: Page Title
parent: "/ParentPath"
mainParent: "SectionName"
parents: "Name:/path;Name2:/path2"
order: 400
---
```

### Available Layouts

| Layout | Description |
|--------|-------------|
| `base` | Base HTML structure (internal use) |
| `default` | Documentation page with sidebar |
| `home` | Homepage layout |
| `page` | Simple content wrapper |
| `toc` | Table of Contents page |
| `appendix` | Appendix content with sidebar |

### Theme Configuration

```yaml
calconnect:
  # Logo paths (light/dark variants)
  logo: /assets/images/logo-purple.svg
  logo_dark: /assets/images/logo-white.svg

  # Organization name for copyright
  organization_name: CalConnect

  # Enable dark mode toggle
  dark_mode: true

  # Use Vite for assets (optional)
  use_vite: false

  # Header navigation links
  navigation:
    header_links:
      - title: "Table of Contents"
        url: "/Table-of-Contents/"
```

## Overriding Components

Create a local version of any theme file to override it:

```
your-site/
├── _layouts/
│   └── default.html       # Override theme layout
├── _includes/
│   └── components/
│       └── header.html    # Override theme component
└── _sass/
    └── calconnect/
        └── _variables.scss  # Override design tokens
```

## Vite + Tailwind CSS (Optional)

### Enable Vite

```yaml
calconnect:
  use_vite: true
  vite:
    port: 3036
```

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev    # Start Vite dev server
npm run build  # Build for production
```

## Content Formats

### Markdown

```yaml
---
layout: default
title: Getting Started
---

# Getting Started

Content here with standard Markdown syntax.
```

### AsciiDoc

```asciidoc
---
layout: default
title: Getting Started
---

= Getting Started

:toc: left

Content here with AsciiDoc syntax.
```

## Custom Sass Variables

Override design tokens in `_sass/calconnect/_variables.scss`:

```scss
// Colors
$color-brand-primary: #7c3aed;
$color-brand-secondary: #a78bfa;

// Typography
$font-sans: 'Inter', system-ui, sans-serif;

// Layout
$header-height: 4rem;
$sidebar-width: 280px;
```

## Development

To set up your environment to develop this theme:

```bash
# Clone the repository
git clone https://github.com/calconnect/jekyll-calconnect.git
cd jekyll-calconnect

# Install Ruby dependencies
bundle install

# Install Node.js dependencies (for Vite/Tailwind)
npm install

# Run the example site
cd example
bundle exec jekyll serve
```

The theme is setup just like a regular Jekyll site. To test modifications,
make changes to the files in `_layouts/`, `_includes/`, or `_sass/` and
preview the changes in the example site.

## License

The theme is available as open source under the terms of the
[MIT License](https://opensource.org/licenses/MIT).
