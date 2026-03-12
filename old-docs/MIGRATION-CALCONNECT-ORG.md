# Migration Plan: calconnect.org to jekyll-calconnect Theme

## Executive Summary

This document provides a detailed migration plan for the calconnect.org website team to adopt the `jekyll-calconnect` theme gem. By migrating calconnect.org FIRST, we ensure the theme's content and structure are correct by deriving them from the proven calconnect.org implementation.

## Current State Analysis

### calconnect.org Architecture (Source of Truth)

```
calconnect.org/
├── _includes/
│   ├── head.html           # Critical CSS + Vite stylesheet tag
│   ├── header.html         # Tailwind-based header
│   └── footer.html         # Tailwind-based footer
├── _layouts/
│   └── default.html        # Main layout
├── _sass/                   # Custom SCSS (legacy + glass effects)
├── assets/images/           # Logo files (source of truth)
├── source/                  # Vite + Tailwind source
│   ├── styles/main.css     # Tailwind entry
│   └── scripts/main.js
└── _config.yml
```

### Key Technical Stack

- **Jekyll 4.3**
- **Vite + Tailwind CSS 4** for styling
- **jekyll-vite** plugin for asset pipeline
- **Dark mode**: `html.dark` class toggled via JavaScript
- **Logo files**:
  - `logo-purple.svg` (light mode)
  - `logo-white.svg` (dark mode)
  - `logo-full-purple.svg` (full logo light)
  - `logo-full-white.svg` (full logo dark)

## Phase 1: Prepare jekyll-calconnect Theme

### 1.1 Copy Assets from calconnect.org

The theme must inherit assets from calconnect.org to ensure consistency:

```bash
# Copy logo files
cp calconnect.org/assets/images/logo-*.svg jekyll-calconnect/assets/images/

# Copy favicon files
cp calconnect.org/favicon* jekyll-calconnect/assets/images/
cp calconnect.org/apple-touch-icon.png jekyll-calconnect/assets/images/
cp calconnect.org/site.webmanifest jekyll-calconnect/assets/
```

### 1.2 Extract CSS Utility Classes

Since jekyll-calconnect cannot use Vite/Tailwind (it's a gem), we must provide static CSS equivalents:

| Tailwind Class | Static CSS Equivalent |
|----------------|----------------------|
| `dark:bg-gray-950` | `html.dark .dark\:bg-gray-950 { background-color: #020617; }` |
| `dark:text-white` | `html.dark .dark\:text-white { color: #ffffff; }` |
| `dark:hidden` | `.dark\:hidden { display: block; } html.dark .dark\:hidden { display: none !important; }` |
| `dark:block` | `.dark\:block { display: none; } html.dark .dark\:block { display: block !important; }` |

### 1.3 Create Theme Configuration Defaults

```yaml
# _data/theme_defaults.yml
calconnect:
  logo: /assets/images/logo-purple.svg
  logo_dark: /assets/images/logo-white.svg
  logo_full: /assets/images/logo-full-purple.svg
  logo_full_dark: /assets/images/logo-full-white.svg
  organization_name: CalConnect
  navigation:
    header_links:
      - title: About
        url: /about/
      - title: Membership
        url: /membership/
      - title: Events
        url: /events/
      - title: Resources
        url: /resources/
```

## Phase 2: Migrate calconnect.org

### 2.1 Update Gemfile

```ruby
# Gemfile
gem "jekyll", "~> 4.3"
gem "jekyll-calconnect", path: "../jekyll-calconnect"  # Local during development

group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-seo-tag"
  gem "jekyll-vite"  # Keep for Tailwind processing
end
```

### 2.2 Update _config.yml

```yaml
theme: jekyll-calconnect

# Keep Vite for Tailwind
vite:
  mode: development  # or production

# Override theme defaults
calconnect:
  logo: /assets/images/logo-purple.svg
  logo_dark: /assets/images/logo-white.svg
  organization_name: CalConnect
  navigation:
    header_links:
      - title: About
        url: /about/
      - title: Membership
        url: /membership/
      - title: Events
        url: /events/
      - title: Resources
        url: /resources/
```

### 2.3 Remove Duplicated Files

After migration, these files can be removed from calconnect.org (they're now in the theme):

```
# Remove from calconnect.org/
_includes/components/header.html  # Use theme's header
_includes/components/footer.html  # Use theme's footer
_includes/head/meta.html          # Use theme's meta
_layouts/base.html                # Use theme's base
_sass/calconnect/                 # Use theme's CSS (keep site-specific overrides)
```

### 2.4 Keep Site-Specific Files

These files should remain in calconnect.org for customization:

```
calconnect.org/
├── _sass/                    # Custom styles (legacy content, glass effects)
├── source/                   # Vite + Tailwind (site-specific builds)
├── _includes/custom-head.html  # Site-specific head content
└── _layouts/default.html     # Can override theme if needed
```

## Phase 3: Verification Checklist

### Visual Regression Testing

Use BackstopJS or similar to compare before/after:

```json
{
  "scenarios": [
    {
      "label": "Homepage - Light Mode",
      "url": "http://localhost:4000/",
      "selectors": [".site-header", ".site-footer", "main"]
    },
    {
      "label": "Homepage - Dark Mode",
      "url": "http://localhost:4000/",
      "selectors": [".site-header", ".site-footer"],
      "onBeforeScript": "setDarkMode.js"
    }
  ]
}
```

### Manual Verification

- [ ] Logo displays correctly in light mode (purple)
- [ ] Logo displays correctly in dark mode (white)
- [ ] Dark mode toggle works
- [ ] Header navigation works
- [ ] Footer links work
- [ ] No FOUC (flash of unstyled content)
- [ ] Mobile menu works
- [ ] All pages render correctly

## Phase 4: DEVGUIDE Migration

Once calconnect.org is successfully migrated and the theme is proven correct:

### 4.1 Update DEVGUIDE Gemfile

```ruby
gem "jekyll-calconnect", "~> 1.0"

group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-asciidoc"  # For AsciiDoc support
end
```

### 4.2 Update DEVGUIDE _config.yml

```yaml
theme: jekyll-calconnect

calconnect:
  logo: /assets/images/logo-purple.svg
  logo_dark: /assets/images/logo-white.svg
  organization_name: CalConnect DEVGUIDE
  navigation:
    header_links:
      - title: Table of Contents
        url: /Table-of-Contents/
```

### 4.3 Remove Old Files

```
# Remove from DEVGUIDE/
_sass/materialize/           # Old CSS framework
_layouts/default.html        # Use theme
_layouts/page.html           # Use theme
_layouts/toc-type.html       # May need custom override
_includes/toc-sidebar.html   # May need custom override
```

## Timeline

| Week | Task |
|------|------|
| 1 | Prepare jekyll-calconnect with assets from calconnect.org |
| 2 | Migrate calconnect.org to use theme |
| 3 | Visual regression testing and bug fixes |
| 4 | Publish theme gem to RubyGems |
| 5 | Migrate DEVGUIDE |
| 6 | Final verification and documentation |

## Rollback Plan

If migration fails:

1. Revert Gemfile changes
2. Remove `theme: jekyll-calconnect` from _config.yml
3. Restore deleted files from git
4. Redeploy

## Success Criteria

1. calconnect.org looks identical to current production
2. DEVGUIDE uses same header/footer styling
3. Dark mode works consistently
4. Logo files are identical across all sites
5. Theme gem can be used for new CalConnect sites
