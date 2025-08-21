# Installed Packages Documentation

This file contains all the packages installed in the Eda Saner Portfolio project.

## Core Dependencies

### Next.js Framework
- **next**: ^13.5.1 - React framework for production
- **react**: ^18.2.0 - JavaScript library for building user interfaces
- **react-dom**: ^18.2.0 - React package for working with the DOM

### Styling & UI
- **tailwindcss**: ^3.3.3 - Utility-first CSS framework
- **tailwindcss-animate**: ^1.0.7 - Animation utilities for Tailwind CSS
- **tailwind-merge**: ^2.5.2 - Utility function to merge Tailwind CSS classes
- **postcss**: ^8.4.30 - Tool for transforming CSS with JavaScript
- **autoprefixer**: ^10.4.15 - PostCSS plugin to parse CSS and add vendor prefixes
- **class-variance-authority**: ^0.7.0 - Creating variants with class names
- **clsx**: ^2.1.1 - Utility for constructing className strings conditionally

### Radix UI Components
- **@radix-ui/react-accordion**: ^1.2.0 - Accordion component
- **@radix-ui/react-alert-dialog**: ^1.1.1 - Alert dialog component
- **@radix-ui/react-aspect-ratio**: ^1.1.0 - Aspect ratio component
- **@radix-ui/react-avatar**: ^1.1.0 - Avatar component
- **@radix-ui/react-checkbox**: ^1.1.1 - Checkbox component
- **@radix-ui/react-collapsible**: ^1.1.0 - Collapsible component
- **@radix-ui/react-context-menu**: ^2.2.1 - Context menu component
- **@radix-ui/react-dialog**: ^1.1.1 - Dialog component
- **@radix-ui/react-dropdown-menu**: ^2.1.1 - Dropdown menu component
- **@radix-ui/react-hover-card**: ^1.1.1 - Hover card component
- **@radix-ui/react-label**: ^2.1.0 - Label component
- **@radix-ui/react-menubar**: ^1.1.1 - Menubar component
- **@radix-ui/react-navigation-menu**: ^1.2.0 - Navigation menu component
- **@radix-ui/react-popover**: ^1.1.1 - Popover component
- **@radix-ui/react-progress**: ^1.1.0 - Progress component
- **@radix-ui/react-radio-group**: ^1.2.0 - Radio group component
- **@radix-ui/react-scroll-area**: ^1.1.0 - Scroll area component
- **@radix-ui/react-select**: ^2.1.1 - Select component
- **@radix-ui/react-separator**: ^1.1.0 - Separator component
- **@radix-ui/react-slider**: ^1.2.0 - Slider component
- **@radix-ui/react-slot**: ^1.1.0 - Slot component
- **@radix-ui/react-switch**: ^1.1.0 - Switch component
- **@radix-ui/react-tabs**: ^1.1.0 - Tabs component
- **@radix-ui/react-toast**: ^1.2.1 - Toast component
- **@radix-ui/react-toggle**: ^1.1.0 - Toggle component
- **@radix-ui/react-toggle-group**: ^1.1.0 - Toggle group component
- **@radix-ui/react-tooltip**: ^1.1.2 - Tooltip component

### Icons & Graphics
- **lucide-react**: ^0.446.0 - Beautiful & consistent icon toolkit
- **three**: ^0.179.1 - JavaScript 3D library for creating 3D graphics

### Internationalization
- **i18next**: ^25.3.4 - Internationalization framework
- **react-i18next**: ^15.6.1 - React bindings for i18next

### Theme Management
- **next-themes**: ^0.3.0 - Theme provider for Next.js applications

### Form Handling
- **react-hook-form**: ^7.53.0 - Performant, flexible forms with easy validation
- **@hookform/resolvers**: ^3.9.0 - Validation resolvers for react-hook-form
- **zod**: ^3.23.8 - TypeScript-first schema validation

### Animations & Effects
- **gsap**: ^3.13.0 - Professional-grade JavaScript animation library

### UI Components & Utilities
- **cmdk**: ^1.0.0 - Command menu component
- **date-fns**: ^3.6.0 - Modern JavaScript date utility library
- **embla-carousel-react**: ^8.3.0 - Carousel component for React
- **input-otp**: ^1.2.4 - OTP input component
- **react-day-picker**: ^8.10.1 - Date picker component
- **react-resizable-panels**: ^2.1.3 - Resizable panel components
- **recharts**: ^2.12.7 - Composable charting library
- **sonner**: ^1.5.0 - Toast notification library
- **vaul**: ^0.9.9 - Drawer component

### TypeScript & Development
- **typescript**: ^5.2.2 - TypeScript language
- **@types/node**: ^20.6.2 - TypeScript definitions for Node.js
- **@types/react**: ^18.2.22 - TypeScript definitions for React
- **@types/react-dom**: ^18.2.7 - TypeScript definitions for React DOM
- **@types/three**: ^0.179.0 - TypeScript definitions for Three.js
- **eslint**: ^8.49.0 - JavaScript linter
- **eslint-config-next**: ^13.5.1 - ESLint configuration for Next.js

### Build Tools
- **@next/swc-wasm-nodejs**: ^13.5.1 - SWC WebAssembly for Node.js

## Package Installation Commands Used

```bash
# Core Three.js types installation
npm add @types/three@latest --save-dev

# All other packages were already included in the initial project setup
```

## Project Structure

The project uses a modern React/Next.js architecture with:
- Component-based design using shadcn/ui
- TypeScript for type safety
- Tailwind CSS for styling
- Three.js for 3D effects
- i18next for internationalization
- React Hook Form for form handling
- GSAP for advanced animations

## Notes

- All packages are kept up to date with their latest stable versions
- The project follows Next.js 13+ app directory structure
- TypeScript is configured for strict type checking
- ESLint is configured for code quality and consistency