# 🎯 Registration Wizard - Multi-Step Form

A modern, production-ready multi-step registration form built with **React**, **React Hook Form**, and **Zod** validation. This project demonstrates enterprise-level form handling with real-time validation, smooth UX, and clean architecture.

## ✨ Features

### Level 1 (Core Functionality) ✅

- **Multi-Step Form** with 3 distinct steps:
  - Step 1: Personal Information (First Name, Last Name, Date of Birth)
  - Step 2: Account Details (Email, Password, Confirm Password)
  - Step 3: Review & Submit
- **Navigation**: Next/Back buttons to move between steps
- **State Persistence**: Form data persists when navigating between steps
- **Success Screen**: Displays submitted data after successful submission

### Level 2 (UX Enhancements) ✅

- **Real-Time Validation**: Instant feedback as users type
  - Email validation with @ symbol check
  - Password must be at least 8 characters
  - Password must contain uppercase, lowercase, and number
  - Confirm Password must match Password
  - Age verification (must be 18+)
- **Disabled Button Logic**: Next button disabled until all current step fields are valid
- **Password Visibility Toggle**: Eye icon to show/hide passwords
- **Visual Progress Bar**: Shows current step and completion percentage

### Level 3 (Enterprise-Grade) ✅

- **React Hook Form**: Industry-standard form library for optimal performance
- **Zod Validation Schema**: Type-safe, declarative validation
- **No Unnecessary Re-renders**: Optimized performance with controlled components
- **Bulletproof Type Safety**: Full TypeScript-ready validation

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (v8 or higher)

### Installation

1. **Install dependencies**:

```bash
pnpm install
```

2. **Start the development server**:

```bash
pnpm dev
```

3. **Open your browser** and navigate to `http://localhost:5173`

## 📦 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Integration between RHF and Zod

## 🏗️ Project Structure

```
Week_7/
├── src/
│   ├── components/
│   │   ├── PersonalInfoStep.jsx      # Step 1: Personal Info
│   │   ├── AccountDetailsStep.jsx    # Step 2: Account Details
│   │   ├── ReviewStep.jsx            # Step 3: Review & Submit
│   │   ├── ProgressBar.jsx           # Visual progress indicator
│   │   └── SuccessScreen.jsx         # Success confirmation screen
│   ├── schemas/
│   │   └── validationSchemas.js      # Zod validation schemas
│   ├── App.jsx                       # Main wizard orchestrator
│   ├── main.jsx                      # App entry point
│   └── styles.css                    # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Validation Rules

### Personal Information (Step 1)

- **First Name**: Required, 2-50 characters
- **Last Name**: Required, 2-50 characters
- **Date of Birth**: Required, must be 18+ years old

### Account Details (Step 2)

- **Email**: Required, valid email format
- **Password**: Required, minimum 8 characters, must contain:
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
- **Confirm Password**: Required, must match password

## 🎓 Learning Objectives

This project teaches:

1. **Controlled Components**: Managing form state with React Hook Form
2. **Multi-Step Forms**: Conditional rendering and state management
3. **Validation**: Real-time validation with Zod schemas
4. **UX Best Practices**: Disabled states, password visibility, progress indicators
5. **Performance**: Optimized re-renders with React Hook Form
6. **Type Safety**: Schema-based validation for bulletproof forms

## 🔧 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build

## 🎯 Key Implementation Details

### State Management

- Parent component (`App.jsx`) maintains global form state
- React Hook Form manages individual step state
- Data persists when navigating between steps

### Validation Strategy

- **Mode: onChange** - Real-time validation as user types
- **Schema-based** - Zod schemas define validation rules
- **Step-specific** - Each step has its own validation schema
- **Progressive** - Next button disabled until current step is valid

### UX Features

- Smooth animations on step transitions
- Clear error messages below inputs
- Visual feedback (red borders on invalid fields)
- Progress bar showing completion percentage
- Password visibility toggles for better UX

## 📝 Usage Example

```javascript
// Example of submitted data format
{
  firstName: "John",
  lastName: "Doe",
  dateOfBirth: "1990-01-15",
  email: "john.doe@example.com",
  password: "SecurePass123",
  confirmPassword: "SecurePass123"
}
```

## 🌟 Why This Approach?

### React Hook Form + Zod

- **Performance**: Minimizes re-renders (only validates changed fields)
- **Developer Experience**: Clean, declarative validation
- **Type Safety**: Full TypeScript support out of the box
- **Industry Standard**: Used by companies like Netflix, Uber, etc.

### Benefits Over Basic useState

- ✅ Better performance (fewer re-renders)
- ✅ Built-in validation handling
- ✅ Easier error management
- ✅ Cleaner code structure
- ✅ Better testing capabilities

## 🎨 Customization

### Styling

All styles are in `src/styles.css`. The design uses:

- Gradient backgrounds
- Smooth animations
- Modern card-based layout
- Responsive design

### Adding More Steps

1. Create a new step component in `src/components/`
2. Add validation schema in `src/schemas/validationSchemas.js`
3. Update `totalSteps` in `App.jsx`
4. Add conditional rendering for the new step

## 📚 Additional Resources

- [React Hook Form Documentation](https://react-hook-form.com/)
- [Zod Documentation](https://zod.dev/)
- [Vite Documentation](https://vitejs.dev/)

## 🏆 Project Completion

This project successfully implements:

- ✅ Level 1: Core multi-step form logic
- ✅ Level 2: Real-time validation and UX polish
- ✅ Level 3: Enterprise-grade implementation with RHF + Zod

---

**Built with ❤️ as part of Week 7 - The Registration Wizard Challenge**
