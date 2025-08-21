# TanStack Table Demo

A responsive table built with TanStack React Table that demonstrates percentage-based column widths.

## Features

- **10 columns** with specific width distributions
- **Full page width** table that never shows horizontal scrollbars
- **Responsive design** that adapts to different screen sizes
- **Percentage-based column widths**:
  - Columns 1, 2, 3: 10% each (30% total)
  - Columns 4, 5, 6, 7, 8: 8% each (40% total)
  - Columns 9, 10: 15% each (30% total)
- **Auto-adjusting** column widths based on page width

## Column Width Breakdown

| Column | Width | Percentage |
|--------|-------|------------|
| 1      | 10%   | 10%        |
| 2      | 10%   | 10%        |
| 3      | 10%   | 10%        |
| 4      | 8%    | 8%         |
| 5      | 8%    | 8%         |
| 6      | 8%    | 8%         |
| 7      | 8%    | 8%         |
| 8      | 8%    | 8%         |
| 9      | 15%   | 15%        |
| 10     | 15%   | 15%        |
| **Total** | **100%** | **100%** |

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Technologies Used

- React 18
- TypeScript
- TanStack React Table
- Vite
- CSS3 with responsive design

## Project Structure

```
src/
├── components/
│   ├── ResponsiveTable.tsx    # Main table component
│   └── ResponsiveTable.css    # Table styles
├── App.tsx                    # Main app component
├── App.css                    # App styles
├── main.tsx                   # Entry point
└── index.css                  # Global styles
```

## Key Implementation Details

- Uses `table-layout: fixed` for precise column width control
- Implements CSS classes for each column to apply specific widths
- Responsive design with media queries for smaller screens
- No horizontal scrollbars - table always fits the container width
- TanStack Table for data management and rendering
