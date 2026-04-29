# ECG-DigitizeNet

Advanced ECG digitization and AI-powered analysis platform with 3D heart visualization, interactive charts, and comprehensive diagnostic insights.

## Features

- **User Authentication**: Secure signup and login system with JWT tokens
- **ECG Upload & Processing**: Upload ECG files in multiple formats (CSV, TXT, DAT, ECG, XML)
- **AI-Powered Analysis**: Mock ML service that simulates realistic ECG analysis
- **Interactive Visualization**: Real-time ECG waveform charts with Recharts
- **3D Heart Model**: Animated 3D heart visualization using Three.js
- **Analysis History**: Track all uploaded ECGs and their results
- **Detailed Reports**: Comprehensive ECG parameter analysis and diagnosis
- **Responsive Design**: Mobile-first design with Tailwind CSS

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19.2** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Recharts** - Chart visualization
- **Three.js** - 3D graphics
- **Lucide React** - Icons

### Backend
- **Next.js API Routes** - Serverless backend
- **In-Memory Database** - Mock storage (easily replaceable with real DB)
- **JWT Authentication** - Secure token-based auth
- **bcrypt** - Password hashing
- **Mock AI Service** - Simulated ECG analysis

## Project Structure

```
├── app/
│   ├── page.tsx                 # Landing page
│   ├── layout.tsx               # Root layout with auth provider
│   ├── globals.css              # Global styles with design tokens
│   ├── auth/
│   │   ├── login/page.tsx       # Login page
│   │   └── signup/page.tsx      # Signup page
│   ├── dashboard/page.tsx       # Main dashboard
│   ├── analysis/[id]/page.tsx   # Analysis detail view
│   └── api/
│       ├── auth/
│       │   ├── register/route.ts
│       │   ├── login/route.ts
│       │   └── me/route.ts
│       └── ecg/
│           ├── upload/route.ts
│           ├── history/route.ts
│           └── analysis/[id]/route.ts
├── components/
│   ├── auth/
│   │   ├── login-form.tsx
│   │   └── signup-form.tsx
│   ├── ecg/
│   │   ├── upload-section.tsx
│   │   ├── analysis-results.tsx
│   │   └── analysis-history.tsx
│   ├── visualization/
│   │   ├── heart-model.tsx
│   │   └── ecg-chart.tsx
│   └── ui/
│       └── [shadcn/ui components]
├── lib/
│   ├── db.ts                    # In-memory database
│   ├── auth.ts                  # Authentication utilities
│   ├── auth-context.tsx         # React auth context
│   ├── ecg-service.ts           # ECG analysis service
│   └── utils.ts                 # Utility functions
└── public/
    └── [assets]
```

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ecg-digitizenet
```

2. Install dependencies
```bash
pnpm install
```

3. Run the development server
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Development

### Key Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint
```

### Adding New Pages

1. Create a new file in `app/[page-name]/page.tsx`
2. Use the authentication context to protect routes:
```tsx
import { useAuth } from '@/lib/auth-context';
```

### Adding New Components

1. Create component in `components/[category]/component-name.tsx`
2. Use existing UI components from `shadcn/ui`
3. Import and use in pages

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires Bearer token)

### ECG Analysis
- `POST /api/ecg/upload` - Upload and analyze ECG file
- `GET /api/ecg/history` - Get user's ECG history
- `GET /api/ecg/analysis/[id]` - Get specific analysis details

All ECG endpoints require Bearer token authorization.

## Database Schema

### Users
- `id` - Unique identifier
- `email` - User email (unique)
- `name` - Full name
- `passwordHash` - Hashed password
- `createdAt` - Account creation timestamp

### ECG Uploads
- `id` - Unique identifier
- `userId` - Owner user ID
- `fileName` - Original file name
- `fileData` - Base64 encoded file
- `uploadedAt` - Upload timestamp

### ECG Analysis
- `id` - Unique identifier
- `uploadId` - Associated upload ID
- `userId` - Owner user ID
- `heartRate` - Heart rate in BPM
- `heartRateVariability` - HRV in ms
- `qrsComplex` - QRS complex duration
- `prInterval` - PR interval duration
- `qtInterval` - QT interval duration
- `diagnosis` - Diagnosis result
- `confidence` - Confidence score (0-1)
- `signalQuality` - Signal quality (0-1)
- `analysisDate` - Analysis timestamp

## Customization

### Color Theme

Edit design tokens in `app/globals.css`:
```css
:root {
  --primary: oklch(0.45 0.25 258.14);
  --secondary: oklch(0.65 0.18 191.94);
  /* ... other tokens ... */
}
```

### Authentication

The app uses JWT tokens stored in localStorage. To integrate with a real backend:

1. Update `lib/auth.ts` to call real API endpoints
2. Implement secure cookie-based sessions instead of localStorage
3. Add CSRF protection

### Database

To use a real database (Supabase, PostgreSQL, MongoDB):

1. Replace `lib/db.ts` with real database client
2. Update API routes to use real queries
3. Implement proper error handling and validation

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables:
   ```
   JWT_SECRET=<random-secret>
   ```
4. Deploy with one click

### Other Platforms

The app uses Next.js with API Routes and works on any Node.js hosting:
- AWS Lambda (via Vercel or SST)
- Google Cloud Run
- DigitalOcean App Platform
- Self-hosted servers

## Security Considerations

- **Production**: Replace in-memory database with persistent storage
- **Authentication**: Use secure HTTP-only cookies for production
- **API Keys**: Never commit API keys or secrets
- **File Upload**: Implement file type validation and size limits
- **Rate Limiting**: Add rate limiting to API endpoints
- **Input Validation**: Implement comprehensive input validation
- **CORS**: Configure CORS properly for production

## ECG Analysis

The mock analysis service (`lib/ecg-service.ts`) simulates realistic ECG parameters:

- Heart Rate: 45-150 bpm (realistic variation)
- Heart Rate Variability: 15-80 ms (health indicator)
- QRS Complex: 80-160 ms (ventricular depolarization)
- PR Interval: 120-200 ms (atrial-ventricular conduction)
- QT Interval: 330-430 ms (ventricular action potential)
- Diagnoses: Normal Sinus Rhythm, Sinus Tachycardia, Sinus Bradycardia

To integrate real AI/ML models:
1. Call external ML API (TensorFlow Serving, PyTorch, etc.)
2. Process ECG image/data with trained model
3. Return real analysis results

## Demo Credentials

For testing, you can create any account. Default database is in-memory, so data resets on server restart.

Example test account:
- Email: `doctor@example.com`
- Name: `Dr. John Smith`
- Password: `password123` (minimum 6 characters)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Database Reset
The in-memory database resets on server restart. For persistent data, integrate a real database.

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the development team.

## Roadmap

- Real AI/ML integration for ECG analysis
- Real database backend (Supabase, PostgreSQL)
- Multi-user institution accounts
- Export to PDF/HL7 formats
- Mobile app (React Native)
- Doctor appointment scheduling
- Patient history management
- Real-time collaboration features
- Advanced anomaly detection
- Integration with medical devices

---

Built with Next.js, React, and Three.js for advanced healthcare technology.
