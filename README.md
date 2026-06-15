# LendingPad Web UI Engineer

**Author:** Rodolfo Olivarria
**Email:** olivarria.rodolfo@gmail.com

---

## Getting Started

### Requirements

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

---

## Project Structure

```
src/
├── App.jsx                         # Root component — manages users state and modal
├── main.jsx                        # Entry point
│
├── components/
│   ├── Button/
│   │   └── Button.jsx              # Reusable button (primary / secondary variants)
│   ├── Icon/
│   │   └── Icon.jsx                # SVG icon component
│   ├── Modal/
│   │   ├── Modal.jsx               # Reusable modal with overlay and keyboard close
│   │   └── UserForm.jsx            # Add / edit user form
│   ├── Pagination/
│   │   └── Pagination.jsx          # Table pagination controls
│   ├── SearchBar/
│   │   └── SearchBar.jsx           # Search input
│   └── Table/
│       ├── Table.jsx               # Main table — handles filter, sort, pagination state
│       ├── TableHeader.jsx         # Column headers with sort indicators
│       ├── TableRow.jsx            # Individual table row
│       ├── TableToolbar.jsx        # Search bar + Add User button
│       ├── TableBadge.jsx          # Status badge (Open, Paid, Due, Inactive)
│       └── ContextMenu.jsx         # Row context menu (Invite, Email, Cost Details)
│
├── pages/
│   └── TablePage.jsx               # Page wrapper for the table view
│
├── data/
│   └── users.js                    # Static user data (30 records)
│
├── assets/
│   └── icons-font/                 # SVG icon files
│
└── styles/
    ├── main.scss                   # Global style entry point
    ├── base/
    │   ├── _variables.scss         # Colors, spacing, breakpoints, shadows
    │   ├── _reset.scss             # CSS reset
    │   ├── _typography.scss        # Base typography
    │   └── _icons.scss             # Icon base styles
    ├── components/
    │   ├── _table.scss
    │   ├── _button.scss
    │   ├── _badge.scss
    │   ├── _context-menu.scss
    │   ├── _modal.scss
    │   ├── _pagination.scss
    │   └── _search-bar.scss
    └── layout/
        └── page.scss               # Page and app layout
```
