## Purpose
Reglas para publicar el post introductorio sobre OpenSpec en español e inglés, con mismo slug, tags, cover propio y acceso desde el listado del blog.

## Requirements

### Requirement: OpenSpec post in both languages
The system SHALL publish the OpenSpec introductory post in Spanish and English using the same slug `openspec-primeros-pasos` in `content/blog/es/` and `content/blog/en/`.

#### Scenario: Post available in both languages
- **WHEN** the OpenSpec post is created
- **THEN** a file with slug `openspec-primeros-pasos` exists in `content/blog/es/` and in `content/blog/en/`

#### Scenario: Equivalent structure
- **WHEN** the Spanish and English versions are compared
- **THEN** both have one H1 title and the same `##` sections in the same order

### Requirement: OpenSpec post metadata
The system SHALL define the OpenSpec post with the tags `openspec`, `sdd`, `github-copilot` and `ai-engineering`, a custom cover, and `published: true` so that it is listed in `/blog` and `/en/blog`.

#### Scenario: Tags present
- **WHEN** the post frontmatter is read
- **THEN** `tags` includes `openspec`, `sdd`, `github-copilot` and `ai-engineering`

#### Scenario: Custom cover per language
- **WHEN** the post declares `cover`
- **THEN** the Spanish version uses `/images/openspec-primeros-pasos-banner.svg` and the English version uses `/images/openspec-primeros-pasos-banner-en.svg`, both existing in `public/images/`

#### Scenario: Listed and accessible
- **WHEN** the post is published in both languages
- **THEN** it appears in the blog list of its locale with its cover, and its page `/blog/openspec-primeros-pasos` (or `/en/blog/openspec-primeros-pasos`) is generated
