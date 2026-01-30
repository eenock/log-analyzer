# Log Analyzer

A browser-based log analysis tool for developers. Upload log files, search with regex patterns, filter by log levels and timestamps, and export filtered results.

## Features

- **File Upload** - Drag and drop or browse for `.log`, `.txt`, or `.json` files
- **Pattern Search** - Search logs with plain text or regular expressions
- **Log Level Filtering** - Filter by ERROR, WARN, INFO, and DEBUG levels
- **Time Range Filtering** - Filter logs by date and time range
- **Statistics Dashboard** - View counts and distributions at a glance
- **Visualizations** - Pie chart for level distribution, area chart for timeline
- **Export Results** - Download filtered logs as TXT, JSON, or CSV
- **Virtualized Rendering** - Handles large log files efficiently

## Supported Log Formats

The parser automatically detects common timestamp and log level patterns:

**Timestamps:**
- ISO 8601: `2024-01-15T10:30:00.000Z`
- Apache/Nginx: `15/Jan/2024:10:30:00`
- Syslog: `Jan 15 10:30:00`
- Unix timestamps: `1705315800`
- Common formats: `2024-01-15 10:30:00`

**Log Levels:**
- ERROR, WARN, INFO, DEBUG (case-insensitive)
- Bracketed: `[ERROR]`, `[error]`
- Prefixed: `ERROR:`, `error -`

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- shadcn/ui

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Upload a log file using drag-and-drop or the file browser
2. View statistics and charts on the dashboard
3. Use filters to narrow down results:
   - Toggle log levels (Error, Warn, Info, Debug)
   - Enter a search query (enable regex mode for patterns)
   - Set date/time range
4. Browse filtered logs in the viewer
5. Export results in your preferred format

## License
MIT License

Copyright (c) 2026 Eringata Enock Emuye

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

