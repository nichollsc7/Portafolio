# Arquitectura Hexagonal - Portafolio Personal

## Descripción General

Este proyecto implementa la arquitectura hexagonal (también conocida como arquitectura de puertos y adaptadores) para crear un portafolio personal modular, mantenible y escalable.

## Estructura de Carpetas

```
src/
├── domain/                    # Capa de Dominio
│   ├── entities/             # Entidades del negocio
│   │   ├── Profile.ts       # Entidad de perfil
│   │   └── Project.ts       # Entidad de proyecto
│   └── repositories/         # Interfaces de repositorios
│       ├── ProfileRepository.ts
│       └── ProjectRepository.ts
│
├── application/              # Capa de Aplicación
│   ├── ports/               # Puertos (interfaces)
│   │   ├── ProfileService.ts
│   │   └── ProjectService.ts
│   └── services/            # Casos de uso
│       ├── ProfileServiceImpl.ts
│       └── ProjectServiceImpl.ts
│
├── infrastructure/           # Capa de Infraestructura
│   ├── repositories/        # Implementaciones de repositorios
│   │   ├── ProfileRepositoryImpl.ts
│   │   └── ProjectRepositoryImpl.ts
│   └── adapters/           # Adaptadores externos (futuro)
│
└── presentation/            # Capa de Presentación
    ├── components/          # Componentes React
    │   ├── Header.tsx
    │   └── Header.css
    ├── hooks/              # Hooks personalizados
    │   └── useProfile.ts
    ├── pages/              # Páginas (futuro)
    └── utils/              # Utilidades (futuro)
```

## Capas de la Arquitectura

### 1. Dominio (Domain)
- **Entidades**: Representan los conceptos principales del negocio
  - `Profile`: Información del perfil personal
  - `Project`: Información de proyectos
- **Repositorios**: Interfaces que definen cómo acceder a los datos

### 2. Aplicación (Application)
- **Puertos**: Interfaces que definen los servicios de la aplicación
- **Servicios**: Implementan la lógica de negocio y casos de uso

### 3. Infraestructura (Infrastructure)
- **Repositorios**: Implementaciones concretas de acceso a datos
- **Adaptadores**: Conectores con sistemas externos (APIs, bases de datos)

### 4. Presentación (Presentation)
- **Componentes**: Interfaces de usuario en React
- **Hooks**: Lógica de estado y efectos secundarios
- **Páginas**: Organización de componentes

## Beneficios de esta Arquitectura

1. **Separación de Responsabilidades**: Cada capa tiene una responsabilidad específica
2. **Independencia de Frameworks**: El dominio no depende de React
3. **Testabilidad**: Fácil de probar cada capa de forma aislada
4. **Mantenibilidad**: Cambios en una capa no afectan otras
5. **Escalabilidad**: Fácil agregar nuevas funcionalidades

## Flujo de Datos

```
Presentación → Aplicación → Dominio
     ↑              ↑         ↑
     ↓              ↓         ↓
Infraestructura ← Repositorios
```

## Ejemplo de Uso

```typescript
// Hook personalizado que usa la arquitectura
const { profile, socialLinks, loading } = useProfile();

// El hook internamente usa:
// 1. ProfileServiceImpl (Aplicación)
// 2. ProfileRepositoryImpl (Infraestructura)
// 3. Profile (Dominio)
```

## Próximos Pasos

1. Implementar más entidades del dominio
2. Agregar adaptadores para APIs externas
3. Implementar sistema de inyección de dependencias
4. Agregar tests unitarios para cada capa
5. Implementar manejo de errores robusto 