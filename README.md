# Context API React - Autenticación

Proyecto educativo de React + TypeScript que demuestra el uso de **Context API** para el manejo de estado global de autenticación.

## 📋 Descripción

Este proyecto implementa un sistema básico de autenticación utilizando Context API de React, demostrando el patrón Provider/Consumer y el uso de custom hooks para acceder al contexto de manera segura.

## 🚀 Tecnologías

- **React 19.1.1**
- **TypeScript 5.9**
- **Vite 7.x** - Build tool
- **Bootstrap 5.3** - Estilos
- **ESLint** - Linting

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── LoginButton.tsx      # Botón de inicio de sesión
│   └── LogoutButton.tsx     # Botón de cierre de sesión
├── context/
│   └── auth/
│       ├── auth-context.tsx    # Definición del contexto
│       └── auth-provider.tsx   # Provider del contexto
├── hooks/
│   └── useAuth.ts           # Custom hook para consumir el contexto
├── interfaces/
│   └── user.interface.ts    # Interface del usuario
├── App.tsx                  # Componente principal
└── main.tsx                 # Punto de entrada
```

## 🔑 Características

- ✅ Implementación de Context API para estado global
- ✅ Custom hook `useAuth` con validación de contexto
- ✅ TypeScript con tipado estricto
- ✅ Patrón Provider/Consumer
- ✅ Componentes funcionales con hooks
- ✅ Manejo de autenticación básica

## 💻 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/Pedroqueh/ProviderReact-useContext.git

# Entrar al directorio
cd ProviderReact-useContext

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

## 🛠️ Scripts Disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Compila el proyecto para producción
npm run lint     # Ejecuta el linter
npm run preview  # Vista previa de la build de producción
```

## 📚 Conceptos Aplicados

### Context API
El proyecto utiliza Context API para manejar el estado de autenticación de forma global:

1. **AuthContext** - Crea el contexto de autenticación
2. **AuthProvider** - Provee el estado y funciones a los componentes hijos
3. **useAuth** - Hook personalizado para consumir el contexto de forma segura

### Flujo de Autenticación

```typescript
// 1. El provider envuelve la aplicación
<AuthProvider>
  <App />
</AuthProvider>

// 2. Los componentes usan el hook personalizado
const { user, login, logout } = useAuth();

// 3. El estado se comparte entre todos los componentes
```

## 🎯 Uso

La aplicación muestra dos estados:

1. **No autenticado**: Muestra mensaje y botón de login
2. **Autenticado**: Muestra información del usuario y botón de logout

```typescript
// Usuario de ejemplo (hardcodeado)
{
  name: "Pascal",
  email: "pascalito@gmail.com"
}
```

## 🤝 Contribuciones

Este es un proyecto educativo. Las sugerencias y mejoras son bienvenidas.

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Autor

**Pedroqueh**

---

⭐ Si te gustó este proyecto, no olvides darle una estrella en GitHub!
