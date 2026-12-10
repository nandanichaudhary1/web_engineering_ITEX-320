
# Design Tokens

Design tokens are reusable values used throughout the application to maintain consistent styling. CSS variables define these values, and Tailwind uses them through the @theme inline configuration.

| Token | Light Theme | Dark Theme | Usage |
|---|---|---|---|
| --bg | #f8fafc | #0b1220 | Main page background |
| --surface | #ffffff | #131c2e | Cards and component backgrounds |
| --text | #0f172a | #e2e8f0 | Main text |
| --muted | #64748b | #94a3b8 | Secondary text |
| --primary | #0ea5e9 | #38bdf8 | Buttons and highlights |
| --primary-contrast | #ffffff | #06202e | Text on primary buttons |
| --border | #e2e8f0 | #243049 | Borders and separators |
| --radius | 0.75rem | 0.75rem | Rounded corners |

## Theme Switching

The light theme is defined using the :root selector. The dark theme overrides the same variables using the [data-theme="dark"] selector.

The ThemeContext changes the data-theme attribute on the HTML document.

## Tailwind Integration

The @theme inline directive connects CSS variables with Tailwind utilities.

Examples:
- bg-bg: Main background
- bg-surface: Card background
- text-fg: Main text
- text-muted: Secondary text
- bg-primary: Primary background
- border-line: Border colour
- rounded-card: Rounded corners
