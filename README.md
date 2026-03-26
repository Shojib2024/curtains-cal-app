# Curtain Calc - Web Dashboard

A professional web-based measurement and calculation tool for curtains business. Built with Next.js and ready to deploy on Vercel.

## Features

✅ **Project Management** - Create and manage client projects
✅ **Room Management** - Organize measurements by room
✅ **Window Measurements** - Record all window specifications
✅ **Fabric Calculations** - Auto-calculate fabric requirements with fullness multiplier
✅ **Motorization Logic** - Calculate track length, motors, and remotes
✅ **Stitching Sheets** - Generate professional stitching sheets for tailors
✅ **Export Options** - Download as text or print as PDF

## Quick Start

### Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   - Go to http://localhost:3000

### Build for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to connect your GitHub/GitLab account and deploy

### Option 2: Using Vercel Web Dashboard

1. Go to https://vercel.com
2. Sign up or log in
3. Click "New Project"
4. Import this repository from GitHub
5. Click "Deploy"

### Option 3: Direct Upload (for ChromeOS)

1. Create a GitHub account (if you don't have one)
2. Create a new repository
3. Upload all files from this project
4. Go to Vercel and import from GitHub
5. Vercel will automatically deploy

## Project Structure

```
curtains-web-app/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page with form
│   └── globals.css         # Global styles
├── lib/
│   └── calculations.ts     # Calculation engine
├── public/                 # Static files
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.js      # Tailwind CSS config
├── next.config.js          # Next.js config
└── README.md              # This file
```

## How to Use

1. **Enter Project Details**
   - Client name
   - Project name
   - Room name and reference

2. **Record Window Measurements**
   - Window width and drop/height
   - Opening type (1-way or 2-way)
   - Curtain type (curtains, sheer, or both)
   - Mounting type (ceiling or wall)
   - Style (American, wave, pencil, eyelet)

3. **Configure Fabric**
   - Select fullness multiplier (2x, 2.5x, or 3x)
   - Choose fabric width
   - Mark if double width fabric

4. **Optional: Enable Motorization**
   - Check "Motorized Curtains" to include motor calculations

5. **Calculate**
   - Click "Calculate" to generate stitching sheet

6. **Export**
   - Download as text file
   - Print or save as PDF
   - Copy to clipboard

## Calculation Logic

### Fabric Calculation
- **Single Width**: (Window Width × Fullness) ÷ Fabric Width = Panels Needed
- **Double Width**: No panel calculation needed, use as-is
- **Total Fabric**: Panels × Window Drop

### Motorization
- **Track Length**: Equals window width (doubled for 2-way or both curtains/sheer)
- **Motors**: 1 per curtain (2 for 2-way opening)
- **Remote**: Single channel for 1 motor, multi-channel for multiple motors

## Environment Variables

No environment variables required for basic functionality.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Form not submitting
- Ensure all required fields are filled (marked with *)
- Check browser console for errors

### Calculations seem wrong
- Verify window measurements are in centimeters
- Check fabric width matches your actual fabric
- Confirm fullness multiplier is appropriate for your style

### Export not working
- Try a different export method (text vs PDF)
- Check browser permissions for downloads
- Clear browser cache and try again

## Support

For issues or questions:
1. Check the calculation logic in `lib/calculations.ts`
2. Review the form validation in `app/page.tsx`
3. Test with sample data first

## License

MIT License - Feel free to use and modify

## Version

1.0.0 - Initial Release
