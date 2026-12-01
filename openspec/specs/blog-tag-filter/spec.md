## Purpose
Filtrado de posts del blog por tags, con conteo de posts por tag (#N), panel flotante de filtros y combinación con la búsqueda por palabras clave.

## Requirements

### Requirement: Tag counts
The system SHALL count, for each tag, the number of published posts that contain it.

#### Scenario: Count shown
- **WHEN** the blog list is displayed
- **THEN** each available tag shows its count in the form `#N`, where N is the number of posts with that tag

#### Scenario: Repeated tag in one post
- **WHEN** a post lists the same tag twice
- **THEN** the post is counted once for that tag

### Requirement: Floating filter panel
The system SHALL show a floating filter panel on the blog list.

#### Scenario: Collapsed panel
- **WHEN** the blog list loads
- **THEN** the panel shows only the "Filtros" button and the number of active filters

#### Scenario: Expanding the panel
- **WHEN** the user clicks the "Filtros" button
- **THEN** the panel expands to show the available tags with their counts

### Requirement: Tag selection filters posts
The system SHALL show only posts that contain at least one selected tag.

#### Scenario: One tag selected
- **WHEN** the user selects the tag "angular"
- **THEN** only posts that include "angular" are listed

#### Scenario: Several tags selected
- **WHEN** the user selects "angular" and "sdd"
- **THEN** posts that include either tag are listed, each once

#### Scenario: No tag selected
- **WHEN** no tag is selected
- **THEN** all posts that match the keyword search are listed

### Requirement: Applied filters visible in the panel
The system SHALL show the applied tag filters as removable chips inside the floating panel.

#### Scenario: Remove a chip
- **WHEN** the user removes a chip for an applied tag
- **THEN** the tag is deselected and the list updates

### Requirement: Combined with keyword search
The system SHALL apply the tag filter together with the keyword search.

#### Scenario: Search and tag together
- **WHEN** a keyword and a tag are both active
- **THEN** only posts that match the keyword and contain a selected tag are listed

### Requirement: No results with filters
The system SHALL show the existing empty-state message when no post matches the active filters.

#### Scenario: Empty result
- **WHEN** the active filters match no post
- **THEN** the empty-state message is displayed
