# Billy Gold - Portfolio

An interactive 2D platformer portfolio website showcasing my resume and professional experience. Navigate through the game world, jump on platforms, and enter doors to discover different sections of my background!

![Portfolio Quest](https://img.shields.io/badge/Portfolio-Quest-gold?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646cff?style=for-the-badge&logo=vite)

## 🎯 Features

- **2D Platformer Mechanics**: Move with arrow keys/WASD, jump with Space
- **Interactive Doors**: Each door leads to a different resume section
- **Parallax Background**: Beautiful layered mountain scenery with a moon
- **Pixel Art Aesthetic**: Retro game-inspired visuals
- **Responsive Design**: Works on desktop and mobile
- **Smooth Animations**: Character movement, door interactions, and particle effects

## 🚪 Resume Sections

- **About Me**: Personal information and contact details
- **Skills**: Technical skills and concepts
- **Education**: Academic background
- **Experience**: Professional work history
- **Projects**: Notable projects and achievements
- **Activities & Interests**: Hobbies and extracurriculars

## 🎮 Controls

| Action      | Keys                         |
| ----------- | ---------------------------- |
| Move Left   | `←` or `A`                   |
| Move Right  | `→` or `D`                   |
| Jump        | `Space` or `W` or `↑`        |
| Enter Door  | `E` or `Enter` (when nearby) |
| Close Modal | `Escape` or click outside    |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or 20.19+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 📦 Deployment to GitHub Pages

### Option 1: Manual Deployment

1. Build the project:

   ```bash
   npm run build
   ```

2. Create a `gh-pages` branch and push the `dist` folder contents:
   ```bash
   git add dist -f
   git commit -m "Deploy to GitHub Pages"
   git subtree push --prefix dist origin gh-pages
   ```

### Option 2: GitHub Actions (Recommended)

1. Create `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: dist

     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - uses: actions/deploy-pages@v4
           id: deployment
   ```

2. Go to your repository Settings → Pages → Source → Select "GitHub Actions"

3. Push to the `main` branch and the site will automatically deploy!

### Custom Domain (Optional)

If you want to use a custom domain:

1. Create a `public/CNAME` file with your domain:

   ```
   yourdomain.com
   ```

2. Configure your DNS to point to GitHub Pages

## 🎨 Customization

### Updating Resume Data

Edit `src/data/resumeData.ts` to update your personal information, skills, experience, etc.

### Changing Colors

The color scheme is defined in `src/index.css` with CSS variables:

- `--accent-gold`: Golden accent color
- `--accent-cyan`: Cyan accent for skills
- `--accent-purple`: Purple for modal styling

### Adding New Doors

1. Add a new section type in `src/types/game.ts`
2. Add content in `src/data/resumeData.ts`
3. Add door configuration in `src/data/levelData.ts`

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties and animations

## 📄 License

MIT License - feel free to use this as inspiration for your own portfolio!

## 👤 Author

**Billy Gold**

- Email: BillyGold1703@gmail.com
- LinkedIn: [linkedin.com/in/Billy-Goldd](https://linkedin.com/in/Billy-Goldd/)

---

_Built with ❤️ and a lot of pixel art inspiration_
