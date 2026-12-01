## Purpose
Reglas para mostrar los tags de los posts con color estable por nombre y un componente reutilizable.

## Requirements

### Requirement: Stable color per tag
The system SHALL assign each tag a color derived only from its name, so the same tag name always renders with the same color.

#### Scenario: Same tag in different posts
- **WHEN** the tag "angular" appears in two different posts
- **THEN** both occurrences render with the same color

#### Scenario: Different tags
- **WHEN** two tags have different names
- **THEN** the system MAY assign them the same color, but SHALL NOT change the color of a tag based on the post it appears in

### Requirement: Reusable tag component
The system SHALL render tags through a single reusable component used by blog cards, blog list items and the post detail page.

#### Scenario: Card and list show the same style
- **WHEN** a tag is shown in a blog card and in the blog list
- **THEN** both use the same component and color

### Requirement: Tag limit preserved
The system SHALL keep showing at most three tags in blog cards and list items.

#### Scenario: Post with more than three tags
- **WHEN** a post has four or more tags
- **THEN** only the first three are shown in cards and list items

### Requirement: Read-only tags
The system SHALL NOT provide any UI to create, edit, delete or annotate tags.

#### Scenario: No management controls
- **WHEN** a user views a blog post, card or list
- **THEN** no control to manage tags or add comments to them is displayed

### Requirement: Dark mode support
The system SHALL render tag colors with readable contrast in light and dark mode.

#### Scenario: Dark theme
- **WHEN** the dark theme is active
- **THEN** tag text and background use dark-mode variants with readable contrast
