# 🚀 Quick Start - Guía para Continuar el Desarrollo

## 📋 Checklist Inicial

Antes de continuar el desarrollo, asegúrate de:

- [ ] Leer `docs/AI_CONTEXT.md` - **CRÍTICO**
- [ ] Leer `docs/PROJECT_OVERVIEW.md`
- [ ] Leer `docs/PHASES.md`
- [ ] Leer `docs/WHAT_IS_DONE.md`
- [ ] Entender la estructura del monorepo
- [ ] Saber qué está completado y qué pendiente

---

## 🎯 Dónde Estamos Ahora

**Fecha**: 2026-01-09
**Fase actual**: Phase 1 completada ✅ (100%)
**Próxima fase**: Phase 2 - Core Framework (Testing y optimización)
**Progreso total**: ~30% del proyecto completo

**Qué funciona**:
- ✅ Monorepo configurado (pnpm + Turborepo + Changesets)
- ✅ Core engine implementado (@strato-css/core)
- ✅ Preset base implementado (@strato-css/preset-base)
- ✅ CI/CD configurado (GitHub Actions)
- ✅ TypeScript project references
- ✅ 145+ utilidades CSS
- ✅ 9 variantes (responsive, dark, states)
- ✅ 36 shortcuts

**Qué NO funciona aún**:
- ⏳ Tests (pendiente implementar)
- ⏳ Build tools integrations (Vite, Webpack, etc.)
- ⏳ Framework integrations (React, Vue, etc.)
- ⏳ Documentation site
- ⏳ Playground app

---

## 🛠️ Setup Inicial

### 1. Instalar Dependencias

```bash
# En la raíz del proyecto
pnpm install
```

**Esto instalará**:
- Todas las dependencias de producción
- Todas las dependencias de desarrollo
- Configurará los symlinks del workspace

**Tiempo estimado**: 2-5 minutos

### 2. Configurar Git Hooks

```bash
# Configurar Husky para pre-commit hooks
pnpm prepare
```

**Esto configurará**:
- Pre-commit hooks para lint-staged
- Linting automático antes de commits
- Formateo automático de código

### 3. Verificar Instalación

```bash
# Verificar que todos los packages se reconocen
pnpm list --depth 0

# Deberías ver:
# @strato-css/config
# @strato-css/core
# @strato-css/preset-base
# Y otros packages sin instalar aún
```

---

## 🏗️ Comandos Esenciales

### Build

```bash
# Build de TODO el monorepo
pnpm build

# Build de un package específico
pnpm --filter @strato-css/core build
pnpm --filter @strato-css/preset-base build

# Build con watch mode (desarrollo)
pnpm --filter @strato-css/core dev
```

### Testing (cuando implementemos)

```bash
# Ejecutar todos los tests
pnpm test

# Tests de un package específico
pnpm --filter @strato-css/core test

# Tests con UI
pnpm test:ui

# Tests en watch mode
pnpm --filter @strato-css/core test --watch
```

### Linting y Formatting

```bash
# Lintear todo
pnpm lint

# Lintear un package específico
pnpm --filter @strato-css/core lint

# Formatear todo
pnpm format

# Formatear un package específico
pnpm --filter @strato-css/core format
```

### Type Checking

```bash
# Type check de todo
pnpm typecheck

# Type check de un package específico
pnpm --filter @strato-css/core typecheck
```

---

## 📝 Workflow de Desarrollo

### Para Continuar con Phase 2 (Testing)

```bash
# 1. Ir al directorio del core
cd packages/core

# 2. Crear estructura de tests
mkdir -p tests/unit tests/integration tests/snapshots

# 3. Crear primer test file
touch tests/unit/generator.test.ts

# 4. Ejecutar tests (aún no hay ninguno)
pnpm test

# 5. Implementar tests según estrategia
# Ver docs/PHASES.md → Phase 2 para detalles
```

### Para Crear Nuevo Package

```bash
# 1. Usar el template en docs/AI_CONTEXT.md
# 2. Seguir estructura de packages existentes
# 3. Agregar a tsconfig.json references
# 4. Actualizar docs/PHASES.md
```

### Para Hacer Changes

```bash
# 1. Crear rama de feature (opcional pero recomendado)
git checkout -b feature/my-feature

# 2. Hacer cambios
# ... editar archivos ...

# 3. Probar cambios
pnpm --filter @strato-css/core build
pnpm --filter @strato-css/core test
pnpm lint
pnpm typecheck

# 4. Si todo pasa, hacer commit
git add .
git commit -m "feat: add my feature"

# 5. Si el cambio es user-facing, crear changeset
pnpm changeset
# Seleccionar tipo: major | minor | patch
# Escribir descripción del cambio

# 6. Push y crear PR
git push origin feature/my-feature
```

---

## 🐛 Troubleshooting

### Problema: "Cannot find module '@strato-css/core'"

**Causa**: Dependencias no instaladas o symlinks rotos

**Solución**:
```bash
# Reinstalar dependencias
rm -rf node_modules **/node_modules
pnpm install

# Si persiste, rebuild del core
pnpm --filter @strato-css/core build
```

### Problema: "TypeScript error: Cannot find module"

**Causa**: Project references no configuradas

**Solución**:
```bash
# Verificar tsconfig.json tiene las referencias
cat tsconfig.json

# Rebuild incremental
pnpm typecheck
```

### Problema: "Build fails with dependency error"

**Causa**: Orden incorrecto de build

**Solución**:
```bash
# Build en orden correcto con Turborepo
pnpm build --force

# O build dependencies primero
pnpm --filter @strato-css/core build
pnpm --filter @strato-css/preset-base build
```

### Problema: "pnpm command not found"

**Causa**: pnpm no instalado globalmente

**Solución**:
```bash
# Instalar pnpm globalmente
npm install -g pnpm@latest

# Verificar versión
pnpm --version  # Debe ser 8.15.1 o superior
```

---

## 🎯 Qué Hacer Ahora

### Opción 1: Continuar con Phase 2 (Testing)

**Qué hacer**:
1. Ir a `packages/core/tests/`
2. Crear estructura de tests
3. Implementar unit tests para generator
4. Implementar tests para rules
5. Implementar integration tests
6. Alcanzar 80%+ coverage

**Archivo de referencia**: `docs/PHASES.md` → Phase 2

### Opción 2: Crear Integración Vite (Phase 4)

**Qué hacer**:
1. Ir a `packages/vite/`
2. Crear Vite plugin basado en @unocss/vite
3. Configurar HMR support
4. Crear tests del plugin
5. Documentar la integración

**Archivo de referencia**: `docs/PHASES.md` → Phase 4

### Opción 3: Configurar VitePress (Phase 7)

**Qué hacer**:
1. Ir a `apps/docs/`
2. Inicializar VitePress
3. Configurar tema custom
4. Crear componentes (Playground, CodeViewer)
5. Escribir documentación
6. Deploy

**Archivo de referencia**: `docs/PHASES.md` → Phase 7

---

## 📚 Referencias Rápidas

### Archivos de Documentación

| Archivo | Propósito |
|---------|-----------|
| `docs/AI_CONTEXT.md` | **CRÍTICO** - Contexto completo para AI |
| `docs/PROJECT_OVERVIEW.md` | Overview del proyecto |
| `docs/PHASES.md` | Fases detalladas y progreso |
| `docs/WHAT_IS_DONE.md` | Lo logrado en detalle |
| `docs/TECHNICAL_DETAILS.md` | Arquitectura técnica |
| `docs/QUICK_START.md` | Este archivo |

### Archivos de Código Clave

| Archivo | Propósito |
|---------|-----------|
| `packages/core/src/index.ts` | **MAIN EXPORT** - Todas las APIs públicas |
| `packages/core/src/engine/generator.ts` | **CORE ENGINE** - Generator API |
| `packages/core/src/rules/base.ts` | **UTILITIES** - 145+ reglas CSS |
| `packages/core/src/themes/default.ts` | **THEME** - Design tokens |
| `packages/core/src/variants/` | **VARIANTS** - Responsive, dark, states |
| `packages/preset-base/src/index.ts` | **PRESET** - Preset base export |

### Comandos Clave

```bash
# Build
pnpm build
pnpm --filter <package> build

# Test (cuando estén implementados)
pnpm test
pnpm --filter <package> test

# Quality
pnpm lint
pnpm typecheck
pnpm format

# Changesets
pnpm changeset
pnpm changeset:version
pnpm changeset:publish
```

---

## 🎓 Conceptos Clave

### Monorepo
- **Qué es**: Un repo con múltiples packages
- **Cómo funciona**: pnpm workspace + Turborepo
- **Por qué lo usamos**: Share code, orchestrate builds

### Workspace Protocol
- **Qué es**: `workspace:*` en package.json
- **Cómo funciona**: pnpm crea symlinks locales
- **Por qué lo usamos**: Dependencias locales sin publicar

### UnoCSS
- **Qué es**: Motor de atomic CSS
- **Cómo funciona**: JIT compilation
- **Por qué lo usamos**: Base de Strato CSS

### Preset
- **Qué es**: Colección de rules + theme + variants
- **Cómo funciona**: Se pasa a createGenerator o defineConfig
- **Por qué lo usamos**: Organizar funcionalidad

### Variantes
- **Qué son**: Modificadores de utilities (hover:, md:, dark:)
- **Cómo funcionan**: Prefix parser + CSS wrapper
- **Por qué las usamos**: Responsive design, interactivity

### Shortcuts
- **Qué son**: Alias para múltiples utilities
- **Cómo funcionan**: Expansión recursiva
- **Por qué los usamos**: Componentes pre-construidos

---

## 💡 Tips de Productividad

### 1. **Usar Turbo para todo**
```bash
# Turborepo cachea outputs, builds son más rápidos
pnpm build  # Primera vez: lento
pnpm build  # Segunda vez: rápido (cache)
```

### 2. **Filtrar por package**
```bash
# Solo trabajar en un package ahorra tiempo
pnpm --filter @strato-css/core build
pnpm --filter @strato-css/core test
pnpm --filter @strato-css/core dev
```

### 3. **Usar watch mode en desarrollo**
```bash
# Auto-rebuild cuando cambias archivos
pnpm --filter @strato-css/core dev
```

### 4. **Type checking incremental**
```bash
# Solo typecheck archivos cambiados
pnpm typecheck  # Usa project references
```

### 5. **Changesets para todo cambio user-facing**
```bash
# Cada vez que cambias la API pública
pnpm changeset
# Esto asegura que la versión se bumpee correctamente
```

---

## 🚨 Errores Comunes

### 1. **"Cannot find module"**
- **Causa**:忘记安装依赖 o忘记build
- **Solución**: `pnpm install && pnpm build`

### 2. **"Type error: Property does not exist"**
- **Causa**: Type definitions incorrectas
- **Solución**: Verificar exports en `package.json`

### 3. **"Build fails with circular dependency"**
- **Causa**: Dependencias cíclicas entre packages
- **Solución**: Revisar estructura de dependencias

### 4. **"Turbo cache is stale"**
- **Causa**: Cache corrupto
- **Solución**: `pnpm build --force`

---

## 📊 Métricas de Progreso

### Para Medir Avance

```bash
# Contar archivos TypeScript creados
find packages -name "*.ts" | wc -l

# Contar líneas de código
find packages -name "*.ts" -exec cat {} \; | wc -l

# Ver tamaño de dist
du -sh packages/*/dist

# Ver coverage (cuando tests estén)
pnpm --filter @strato-css/core test --coverage
```

### Targets de Calidad

| Métrica | Actual | Target | Estado |
|---------|--------|--------|--------|
| Packages completados | 3 | 15 | ⏳ 20% |
| Tests escritos | 0 | 100+ | ⏳ 0% |
| Coverage | 0% | 80%+ | ⏳ 0% |
| Docs escritas | 8 | 50+ | ⏳ 16% |
| Phases completadas | 1 | 10 | ⏳ 10% |

---

## 🎖️ Próximos Hitos

### Milestone 1: Core con Tests (Phase 2)
- [ ] 80%+ coverage en @strato-css/core
- [ ] Unit tests para generator
- [ ] Integration tests para pipeline
- [ ] Snapshot tests para CSS output
- [ ] Performance benchmarks

### Milestone 2: Primer Integración (Phase 4)
- [ ] Vite plugin funcionando
- [ ] Demo app usando Vite plugin
- [ ] Tests del plugin
- [ ] Docs de integración

### Milestone 3: Documentación Pública (Phase 7)
- [ ] VitePress site online
- [ ] Guías completas
- [ ] Reference docs
- [ ] Examples interactivos

### Milestone 4: v0.1.0 Release (Phase 10)
- [ ] Todos los packages publicados
- [ ] GitHub release creado
- [ ] Docs y playground deployados
- [ ] Anuncio público

---

## 🤝 Contribución

### Si eres nuevo en el proyecto:

1. **Lee toda la documentación en `/docs`**
2. **Entiende la estructura del monorepo**
3. **Familiarízate con el código existente**
4. **Empieza con tareas pequeñas**
5. **Pregunta cuando no estés seguro**

### Si eres desarrollador experimentado:

1. **Lee `docs/AI_CONTEXT.md` primero**
2. **Revisa `docs/PHASES.md` para roadmap**
3. **Verifica `docs/WHAT_IS_DONE.md`**
4. **Sigue patrones existentes**
5. **Mantén consistencia**

---

## 📞 Soporte

### Si tienes problemas:

1. **Revisa esta guía primero**
2. **Busca en `docs/`**
3. **Verifica el código existente**
4. **Pregunta con contexto específico**

### Recursos:

- **Documentación**: `docs/`
- **Código**: `packages/`, `apps/`
- **Tests**: `packages/*/tests/` (cuando existan)
- **Examples**: `apps/docs/examples/` (cuando existan)

---

## 🎯 Resumen Ejecutivo

**Estado actual**: Foundation completada (Phase 1)
**Siguiente paso**: Phase 2 - Testing y optimización
**Meta**: v0.1.0 release en ~12 semanas

**Para empezar AHORA**:
1. `pnpm install`
2. `pnpm --filter @strato-css/core build`
3. Elegir próxima tarea de `docs/PHASES.md`
4. Implementar siguiendo patrones existentes
5. Testing, linting, type checking
6. Commit + changeset (si aplica)

**Recuerda**:
- 📖 Lee `docs/AI_CONTEXT.md` PRIMERO
- 🏗️ Sigue patrones existentes
- 🧪 Testea todo
- 📝 Documenta cambios
- 🎯 Mantén calidad

---

**Última actualización**: 2026-01-09
**Versión**: 0.0.1-alpha
**Próxima revisión**: Al terminar Phase 2
