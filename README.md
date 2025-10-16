# 🎮 Tic-Tac-Toe

Un juego clásico de Tic-Tac-Toe (Tres en Raya) construido con React y Tailwind CSS v4, con una interfaz moderna y funcionalidades avanzadas.

## ✨ Características

- 🎨 **Diseño Moderno**: Interfaz elegante con gradientes y animaciones usando Tailwind CSS v4
- 🏆 **Detección de Ganador**: Resalta automáticamente los tres cuadrados ganadores
- 🤝 **Detección de Empate**: Muestra mensaje cuando no hay ganador
- 📜 **Historial de Movimientos**: Navega a través de todos los movimientos del juego
- 📍 **Ubicación de Movimientos**: Muestra las coordenadas (columna, fila) de cada movimiento
- 🔄 **Ordenamiento**: Alterna entre orden ascendente y descendente del historial
- ⚡ **Optimizado con React**: Usa `React.memo` y `useMemo` para mejor rendimiento
- 🎯 **Estado Actual Destacado**: El movimiento actual se resalta en el historial

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone <tu-repositorio-url>

# Navegar al directorio
cd Tic-Tac-Toe

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 🛠️ Tecnologías

- **React 19** - Biblioteca UI
- **Vite 7** - Build tool y dev server
- **Tailwind CSS v4** - Framework CSS utility-first
- **ESLint** - Linting de código

## 🎯 Cómo Jugar

1. Los jugadores se turnan para colocar X u O en el tablero
2. El primer jugador en conseguir tres en línea (horizontal, vertical o diagonal) gana
3. Si el tablero se llena sin ganador, es empate
4. Usa el historial para volver a cualquier movimiento anterior
5. Ordena el historial ascendente o descendentemente según tu preferencia

## 📁 Estructura del Proyecto

```
src/
├── App.jsx          # Componente principal
├── Game.jsx         # Lógica del juego e historial
├── Board.jsx        # Tablero y lógica de ganador
├── Square.jsx       # Componente de cuadrado individual
├── main.jsx         # Punto de entrada
└── styles.css       # Estilos con Tailwind
```

## 🎨 Características Visuales

- Fondo con gradiente multicolor
- Tarjetas con sombras y bordes redondeados
- Animaciones suaves en hover y click
- Scroll personalizado en el historial
- Resaltado dorado para cuadrados ganadores
- Botones con efectos de escala interactivos

## 📝 Licencia

MIT

## 👨‍💻 Autor

Desarrollado con ❤️ usando React y Tailwind CSS
