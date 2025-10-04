# Formik Input Component Demo

A comprehensive collection of custom input components with Formik integration, featuring various validation types, responsive design, and beautiful UI built with React and Tailwind CSS.

## Features

- 🎯 **Custom Input Components**: Text, email, password, phone, number, textarea, and select inputs
- ✅ **Comprehensive Validation**: Built-in validation using Yup schemas
- 🎨 **Beautiful UI**: Modern design with Tailwind CSS
- 📱 **Responsive Design**: Works perfectly on all device sizes
- 🔒 **Password Toggle**: Show/hide password functionality
- 🎭 **Visual Feedback**: Success and error states with icons
- 🎪 **Multiple Forms**: Registration, Contact, and Payment form examples
- ⚡ **Formik Integration**: Seamless form state management

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Components

### Input Component

The main input component with the following props:

```jsx
<Input
  name="fieldName"           // Required: Field name for Formik
  label="Field Label"        // Optional: Label text
  type="text"               // Optional: Input type (text, email, password, etc.)
  placeholder="Placeholder"  // Optional: Placeholder text
  required={true}           // Optional: Show required asterisk
  showPasswordToggle={true} // Optional: Show password toggle for password fields
  leftIcon={<Icon />}       // Optional: Left icon component
  rightIcon={<Icon />}      // Optional: Right icon component
  disabled={false}          // Optional: Disable input
  className="custom-class"  // Optional: Additional CSS classes
/>
```

### TextArea Component

```jsx
<TextArea
  name="message"
  label="Message"
  placeholder="Enter your message"
  rows={4}
  required
/>
```

### Select Component

```jsx
<Select
  name="country"
  label="Country"
  placeholder="Select your country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'ca', label: 'Canada' }
  ]}
  required
/>
```

## Validation Types

The project includes comprehensive validation schemas:

- **Required fields**
- **Email validation**
- **Password strength** (uppercase, lowercase, numbers, special characters)
- **Phone number validation**
- **Name validation** (letters and spaces only)
- **Username validation** (alphanumeric and underscores)
- **URL validation**
- **Age validation** (13-120 years)
- **Credit card validation**
- **CVV validation**
- **ZIP code validation**
- **Date validation**
- **Number validation**

## Form Examples

### Registration Form
- First Name, Last Name
- Email with validation
- Username with custom rules
- Password with strength requirements
- Confirm Password with matching validation
- Phone number
- Age
- Country selection
- Terms and conditions checkbox

### Contact Form
- Name and email (required)
- Phone (optional)
- Subject
- Message textarea

### Payment Form
- Credit card number
- Expiry date (MM/YY format)
- CVV
- Cardholder name
- ZIP code

## Styling

The components use Tailwind CSS with custom color schemes:

- **Primary**: Blue tones for main actions
- **Error**: Red tones for validation errors
- **Success**: Green tones for successful validation
- **Gray**: Neutral tones for text and borders

## Customization

You can easily customize the components by:

1. **Modifying colors** in `tailwind.config.js`
2. **Adding new validation rules** in `src/utils/validation.js`
3. **Creating new input types** by extending the base Input component
4. **Customizing styles** in `src/index.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.
