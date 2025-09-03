// README.md
# WasteSmart AI - Intelligent Waste Management for Nigeria

A production-ready Next.js application that uses AI to analyze waste images and provide recommendations for recycling, disposal, and business opportunities across Nigeria.

## 🌟 Features

- **AI-Powered Analysis**: Uses Google's Gemini AI to identify and classify waste items
- **Location-Aware Recommendations**: Provides state and LGA-specific disposal/recycling options
- **Business Opportunities**: Suggests potential income streams from recyclable materials
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices
- **Type-Safe**: Built with TypeScript for better development experience
- **SEO Optimized**: Includes meta tags, sitemap, and structured data
- **Accessible**: Follows WCAG guidelines for inclusive design

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm
- Google Gemini API key

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/your-username/wastesmart-ai.git
cd wastesmart-ai
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Add your Gemini API key to \`.env.local\`:
\`\`\`
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

\`\`\`
src/
├── app/                    # Next.js 14 App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Homepage
│   └── loading.tsx       # Loading UI
├── components/           # Reusable components
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Layout components
│   ├── sections/        # Page sections
│   └── waste/           # Waste analysis components
├── lib/                 # Utility functions
├── types/               # TypeScript type definitions
├── data/                # Static data
└── hooks/               # Custom React hooks
\`\`\`

## 🔧 Configuration

### Environment Variables

- \`GEMINI_API_KEY\`: Your Google Gemini API key (required)
- \`NEXT_PUBLIC_APP_URL\`: Your application URL
- \`NEXT_PUBLIC_GA_ID\`: Google Analytics ID (optional)

### Customization

1. **Styling**: Modify \`tailwind.config.ts\` for custom colors and themes
2. **States/LGAs**: Update \`src/data/nigeria-states.ts\` to add more locations
3. **Waste Categories**: Modify \`src/lib/constants.ts\` for additional waste types

## 📱 API Usage

### Analyze Waste Endpoint

\`POST /api/analyze\`

**Parameters:**
- \`image\`: File (JPG, PNG, WEBP, max 10MB)
- \`state\`: String (Nigerian state name)
- \`lga\`: String (Local Government Area)

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "waste_type": "Plastic Bottle",
    "classification": "Recyclable",
    "confidence": "92%",
    "recommendation": "Take this to the XYZ Recycling Center in Lokoja for processing.",
    "business_opportunity": "Plastic bottles can be sold to recycling vendors around Kogi state for N100-N150 per kg."
  }
}
\`\`\`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repo to [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Google Cloud Platform
- Azure Static Web Apps

## 🧪 Testing

\`\`\`bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Build for production
npm run build
\`\`\`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/amazing-feature\`
3. Commit your changes: \`git commit -m 'Add amazing feature'\`
4. Push to the branch: \`git push origin feature/amazing-feature\`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Gemini AI for waste image analysis
- Tailwind CSS for styling
- shadcn/ui for UI components
- Next.js team for the amazing framework
- Nigerian environmental agencies for waste management guidance

## 📞 Support

For support, email hello@wastesmartai.ng or create an issue in this repository.