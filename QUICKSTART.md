# ECG-DigitizeNet Quick Start Guide

Get up and running with ECG-DigitizeNet in 5 minutes!

## Prerequisites

- Node.js 18.17 or later
- pnpm (recommended) or npm
- A code editor (VS Code recommended)

## Installation (< 2 minutes)

### 1. Clone/Download Project
```bash
cd ecg-digitizenet
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Start Development Server
```bash
pnpm dev
```

You'll see:
```
▲ Next.js 16.2.0
- Local:        http://localhost:3000
```

## First Steps (< 3 minutes)

### 1. Open the App
Visit [http://localhost:3000](http://localhost:3000)

You'll see the landing page with:
- Hero section
- Feature overview
- Call-to-action buttons

### 2. Create an Account
Click "Get Started" or "Sign Up"

Fill in:
- **Full Name**: Dr. John Smith
- **Email**: doctor@example.com
- **Password**: password123 (minimum 6 characters)
- **Confirm Password**: password123

Click "Sign Up"

### 3. Explore the Dashboard
You're now in the dashboard with:
- Upload section for ECG files
- Quick start guide
- Analysis history (empty for new users)

### 4. Test ECG Upload
Try uploading a test file:

**Option A: Create a Test File**
```
# Create test.csv with sample ECG data
10,20,15,25,30,28,22,18,15,20
```

**Option B: Use Any CSV/TXT File**
The app accepts any file format for demo purposes.

Click "Choose File" or drag-and-drop
The app will:
1. Upload the file
2. Process it (simulated ML analysis)
3. Generate analysis results
4. Store in history

### 5. View Analysis Results
Click the analysis in the history panel to see:
- Heart rate and variability
- ECG parameters (QRS, PR interval, QT interval)
- Diagnosis (Normal Sinus Rhythm, etc.)
- Parameter ranges and abnormalities
- Confidence and signal quality scores

## Key Features to Explore

### Upload Interface
- Drag-and-drop zone
- File selector button
- Support for multiple formats
- Real-time upload status

### Analysis Results
- Interactive waveform chart
- Color-coded parameter indicators
- Medical reference information
- Export options

### Dashboard
- Analysis history table
- Quick access to past analyses
- File dates and diagnoses
- Refresh button

### Responsive Design
- Try on different screen sizes
- Mobile-friendly interface
- Touch-friendly buttons

## Common Tasks

### Upload a New ECG
1. Dashboard → Choose File
2. Select any .csv, .txt, or other file
3. Wait for analysis (1-2 seconds)
4. View results immediately

### View Past Analysis
1. Dashboard → Analysis History
2. Click "View" button on any row
3. See full analysis page
4. Click "Download" to export (feature ready)

### Sign Out
1. Top right corner → "Logout"
2. Returns to home page
3. Session cleared

### Create Another Account
1. Go to Sign Up page
2. Enter different email
3. Each account is separate

## Testing Tips

### Test Data Ideas
1. **Normal case**: Any file with moderate size
2. **Boundary case**: Very small file
3. **Multiple uploads**: Upload 3-5 different files
4. **History check**: View different analyses

### Browser Features to Test
1. **Responsive**: Resize window (mobile, tablet, desktop)
2. **Dark mode**: Toggle dark mode in browser
3. **Offline**: Try without internet (some features work offline)
4. **Local storage**: Check browser dev tools → Application

### Component Features
1. **Charts**: Hover over waveform to see tooltips
2. **3D Model**: (Ready for integration)
3. **Forms**: Try invalid inputs (validation works)
4. **Navigation**: Test all menu buttons

## Architecture Overview

### Frontend Flow
```
Landing Page → Sign Up/Login → Dashboard → Upload → Analysis View
```

### Data Flow
```
User Upload → API Endpoint → Processing → Database → Results Display
```

### Authentication
```
Register → JWT Token → localStorage → Protected Routes
```

## File Formats Accepted

The demo accepts any file format:
- ✅ CSV files (.csv)
- ✅ Text files (.txt)
- ✅ ECG data (.ecg)
- ✅ DAT files (.dat)
- ✅ XML files (.xml)

For production, implement real ECG format parsing.

## Mock Data Characteristics

The analysis service generates realistic ECG data:

**Always Present:**
- Heart Rate: 45-150 bpm
- Heart Rate Variability: 15-80 ms
- QRS Complex: 80-160 ms
- PR Interval: 120-200 ms
- QT Interval: 330-430 ms

**Randomized:**
- Diagnosis (70% Normal, 30% Abnormal)
- Confidence (85-99%)
- Signal Quality (75-99%)
- Abnormalities (ST elevation, T wave inversion)

## Next Steps

### To Deploy
1. Push to GitHub
2. Connect to Vercel
3. Set `JWT_SECRET` environment variable
4. Deploy with one click

### To Customize
1. Edit `app/globals.css` for colors
2. Modify `lib/ecg-service.ts` for analysis logic
3. Update components in `components/`
4. Add pages in `app/`

### To Connect Real Services
1. **Database**: Replace `lib/db.ts`
2. **AI/ML**: Update `lib/ecg-service.ts`
3. **Storage**: Add file upload service
4. **Auth**: Integrate NextAuth or Auth0

## Troubleshooting

### Port 3000 in Use
```bash
# Kill existing process
lsof -ti:3000 | xargs kill -9
# Restart dev server
pnpm dev
```

### Dependencies Error
```bash
# Clear cache and reinstall
rm -rf node_modules .next
pnpm install
pnpm dev
```

### Can't Login
```
Check:
- Email matches exactly (case-sensitive)
- Password is at least 6 characters
- No spaces in email
```

### Upload Not Working
```
Check:
- File exists
- Browser console for errors (F12)
- Internet connection
- Server is running
```

### Stuck on Loading
```
Check:
- Refresh page (Ctrl+R or Cmd+R)
- Clear browser cache
- Check network tab in dev tools
- Restart dev server
```

## Key Files to Know

| File | Purpose |
|------|---------|
| `app/page.tsx` | Landing page |
| `app/dashboard/page.tsx` | Main dashboard |
| `lib/auth.ts` | Authentication logic |
| `lib/db.ts` | Data storage |
| `lib/ecg-service.ts` | ECG analysis |
| `components/ecg/` | ECG components |
| `app/api/` | Backend endpoints |

## Learning Resources

### Within the Project
- Read comments in `lib/auth.ts` for auth flow
- Check `lib/db.ts` for data structure
- Review `app/api/` for endpoint patterns
- Study component props for usage

### External Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Three.js Documentation](https://threejs.org/docs)

## What's Working Now

✅ User registration and login  
✅ ECG file upload  
✅ Simulated analysis processing  
✅ Results display and visualization  
✅ Analysis history tracking  
✅ Responsive design  
✅ Authentication protection  
✅ Dark mode support  

## What's Ready to Integrate

🔧 Real database backend  
🔧 Real ML/AI analysis  
🔧 File storage service  
🔧 Email notifications  
🔧 Advanced export features  
🔧 Multi-user institutions  

## Success Indicators

When everything is working:
- ✅ Can create account
- ✅ Can login
- ✅ Can upload files
- ✅ See instant analysis
- ✅ View history
- ✅ Responsive on mobile

## Support

Need help?
1. Check README.md for detailed docs
2. Review IMPLEMENTATION.md for technical details
3. Check browser console for errors (F12)
4. Review component code for examples
5. Check `.env.local.example` for configuration

---

**You're all set!** Start exploring and building with ECG-DigitizeNet. Happy coding! 🚀
