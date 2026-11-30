## Purpose
Reglas para publicar cada post del blog en español e inglés con el mismo slug, frontmatter, estructura y cover.

## Requirements

### Requirement: Bilingual post publication
The system SHALL publish every blog post in both Spanish and English, using the same slug in `content/blog/es/` and `content/blog/en/`.

#### Scenario: Post available in both languages
- **WHEN** a post is published
- **THEN** a file with the same slug exists in `content/blog/es/` and in `content/blog/en/`

#### Scenario: Missing translation
- **WHEN** a post exists in only one language
- **THEN** the post is not considered ready for publication

### Requirement: Fixed post format
The system SHALL use the same frontmatter fields and the same section structure in both language versions of a post.

#### Scenario: Required frontmatter
- **WHEN** a post file is created or updated
- **THEN** its frontmatter includes `title`, `excerpt`, `date`, `tags`, `published` and `cover`

#### Scenario: Equivalent structure
- **WHEN** the Spanish and English versions are compared
- **THEN** both have one H1 title and the same `##` sections in the same order

### Requirement: Post cover
The system SHALL use a cover image from `public/images/` for each post.

#### Scenario: Cover reference
- **WHEN** a post declares `cover`
- **THEN** the value is a path under `/images/` that exists in `public/images/`
