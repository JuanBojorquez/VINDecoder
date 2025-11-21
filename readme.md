# VIN Decoder App

<div align="center">

A modern, professional mobile application built with **Ionic**, **React**, and **TypeScript** that allows users to decode Vehicle Identification Numbers (VINs) and retrieve detailed vehicle information.

![Ionic](https://img.shields.io/badge/Ionic-8.0.0-3880FF?style=flat&logo=ionic)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.1.6-3178C6?style=flat&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.2.0-646CFF?style=flat&logo=vite)

</div>

---

## ✨ Features

- 🔍 **VIN Input & Validation** - Manual VIN entry with real-time validation
- ✅ **Smart Validation** - Ensures VIN format compliance (17 characters, valid character set)
- 📊 **Detailed Information** - Displays comprehensive vehicle details including:
  - Manufacturer & Make
  - Model & Model Year
  - Vehicle Type & Body Class
  - Additional specifications
  - Airbag information
- 🎨 **Modern UI/UX** - Clean, professional interface with responsive design
- 🌓 **Dark Mode Support** - Automatic dark mode based on system preferences
- ⚡ **Fast & Efficient** - Built with Vite for optimal performance
- 📱 **Cross-Platform** - Works on iOS, Android, and Web

---

## 🏗️ Architecture & Best Practices

This project follows industry best practices and clean code principles:

### Project Structure

```
src/
├── components/          # Reusable React components
├── pages/              # Page components
│   └── Home.tsx        # Main VIN decoder page
├── services/           # API service layer
│   └── vinService.ts   # VIN decoder API integration
├── types/              # TypeScript type definitions
│   └── vehicle.types.ts
├── utils/              # Utility functions
│   └── vinValidator.ts # VIN validation logic
└── theme/              # Styling and theme variables
```

### Key Features

- ✅ **TypeScript** - Full type safety throughout the application
- ✅ **Service Layer** - Separated API logic from UI components
- ✅ **Custom Validation** - Reusable VIN validation utilities
- ✅ **Type Definitions** - Strongly typed data structures
- ✅ **Error Handling** - Comprehensive error handling and user feedback
- ✅ **Code Documentation** - JSDoc comments on functions and components
- ✅ **Responsive Design** - Mobile-first, works on all screen sizes

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- *Optional*: Ionic CLI for mobile builds (`npm install -g @ionic/cli`)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/JuanBojorquez/VINDecoder.git
   cd vin-decoder-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_DECODER_API_URL=https://your-api-url.com/api/decode
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

---

## 📱 Building for Mobile

### iOS

```bash
ionic capacitor run ios
```

### Android

```bash
ionic capacitor run android
```

### Production Build

```bash
npm run build
```

---

## 🧪 Testing

### Unit Tests

```bash
npm run test.unit
```

### End-to-End Tests

```bash
npm run test.e2e
```

### Linting

```bash
npm run lint
```

---

## 📖 Usage

### Decoding a VIN

1. **Enter VIN**: Type or paste a 17-character VIN into the input field
2. **Validation**: The app will automatically validate the VIN format in real-time
3. **Decode**: Click the "Decode VIN" button to retrieve vehicle information
4. **View Results**: Vehicle details will be displayed in organized, easy-to-read cards

### VIN Format Rules

- Must be exactly **17 characters**
- Can only contain: `A-H, J-N, P, R-Z, 0-9`
- Cannot contain: `I, O, Q` (to avoid confusion with 1 and 0)

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| **Ionic Framework** | Cross-platform mobile UI framework |
| **React** | Component-based UI library |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Fast build tool and dev server |
| **Capacitor** | Native mobile functionality |
| **Cypress** | E2E testing framework |
| **Vitest** | Unit testing framework |

---

## 📂 API Integration

The app integrates with a VIN decoder REST API. The expected API response format:

```typescript
{
  "manufacturer": "Honda",
  "make": "Honda",
  "model": "Accord",
  "modelYear": "2023",
  "vehicleType": "Passenger Car",
  "bodyClass": "Sedan",
  "otherInformation": {
    "airbags": {
      "frontAirbags": "Driver and Passenger",
      "sideAirbags": "Front and Rear"
    },
    // ... other fields
  }
}
```

Error responses:

```typescript
{
  "error": "Invalid VIN format"
}
```

---

## 🎨 Customization

### Theming

Modify theme colors in `src/theme/variables.css`:

```css
:root {
  --ion-color-primary: #3880ff;
  --ion-color-secondary: #3dc2ff;
  /* ... more colors */
}
```

### Styling

Component-specific styles are located in `src/pages/Home.css`.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Juan Bojorquez**

- GitHub: [@JuanBojorquez](https://github.com/JuanBojorquez)

---

## 🙏 Acknowledgments

- Built with [Ionic Framework](https://ionicframework.com/)
- Icons from [Ionicons](https://ionic.io/ionicons)
- VIN decoding powered by external API

---

<div align="center">

Made with ❤️ using Ionic + React + TypeScript

</div>
