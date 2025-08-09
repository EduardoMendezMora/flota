# ArrendAutos - Sistema de Administración de Flota Vehicular

Una aplicación web moderna para la gestión completa de flotas de vehículos, construida con Next.js, Prisma y PostgreSQL.

## 🚀 Características

### 📊 Dashboard Inteligente
- **Estadísticas en tiempo real**: Total de vehículos, valor de la flota, vehículos por estado
- **Gráficos visuales**: Distribución por estado, top marcas, vehículos recientes
- **Acciones rápidas**: Navegación directa a funciones principales

### 🚗 Gestión de Vehículos
- **CRUD completo**: Crear, leer, actualizar y eliminar vehículos
- **Información detallada**: Datos técnicos, comerciales y empresariales
- **Estados dinámicos**: Disponible, En Ruta, Taller, Reservado, Mantenimiento
- **Búsqueda avanzada**: Filtros por marca, estado, año y búsqueda por texto

### 📈 Reportes y Análisis
- **Estadísticas avanzadas**: Distribución por estado, marca y año
- **Valoración de flota**: Cálculo automático del valor total
- **Historial de cambios**: Seguimiento de modificaciones
- **Exportación**: Preparado para exportar a PDF y Excel

### ⚙️ Configuración del Sistema
- **Información empresarial**: Datos de la empresa y contacto
- **Configuración regional**: Moneda y zona horaria
- **Notificaciones**: Configuración de alertas por email y WhatsApp
- **Respaldo**: Gestión de copias de seguridad

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Base de Datos**: PostgreSQL (hosted en Render)
- **ORM**: Prisma
- **Iconos**: Heroicons, Lucide React
- **Utilidades**: clsx, tailwind-merge

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Base de datos PostgreSQL (Render, Railway, o local)

## 🚀 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd arrendautos
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   Crear archivo `.env.local`:
   ```env
   DATABASE_URL="postgresql://usuario:password@host:puerto/database"
   ```

4. **Configurar la base de datos**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

6. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🗄️ Estructura de la Base de Datos

### Modelo Vehiculo
```prisma
model Vehiculo {
  id                  String   @id @default(cuid())
  
  // Identificación del vehículo
  placa               String   @unique
  marca               String
  modelo              String
  anio                Int
  carroceria          String?
  cilindrada          Int?
  cilindros           Int?
  combustible         String?
  transmision         String?
  traccion            String?
  color               String?
  vin                 String?  @unique
  
  // Empresa / representante
  arrendadora               String?
  identificacionJuridica    String?
  apoderado                 String?
  identificacionApoderado   String?
  
  // Condiciones comerciales
  plazoSemanas         Int?
  precioSemanal        Decimal? @db.Decimal(12,2)
  gastosAdms           Decimal? @db.Decimal(12,2)
  
  // Estado
  estadoActual         EstadoActual?
  estadoInventario     EstadoInventario?
  
  // Otros
  idGrupoWhatsapp      String?
  linkFotos            String?
  vendedor             String?
  
  // Timestamps
  creadoEn             DateTime  @default(now())
  actualizadoEn        DateTime  @updatedAt
}
```

### Enums
```prisma
enum EstadoActual {
  Taller
  Ruta
  Disponible
  Reservado
  Mantenimiento
  Otros
}

enum EstadoInventario {
  Inventario
  Reservado
  Vendido
  Baja
  Otros
}
```

## 📁 Estructura del Proyecto

```
arrendautos/
├── app/
│   ├── api/
│   │   └── vehiculos/
│   │       ├── route.ts              # API CRUD principal
│   │       └── [id]/
│   │           └── route.ts          # API operaciones individuales
│   ├── vehiculos/
│   │   ├── page.tsx                  # Lista de vehículos
│   │   ├── nuevo/
│   │   │   └── page.tsx              # Formulario nuevo vehículo
│   │   └── [id]/
│   │       ├── page.tsx              # Detalle del vehículo
│   │       └── editar/
│   │           └── page.tsx          # Formulario edición
│   ├── reportes/
│   │   └── page.tsx                  # Página de reportes
│   ├── configuracion/
│   │   └── page.tsx                  # Configuración del sistema
│   ├── layout.tsx                    # Layout principal con sidebar
│   ├── page.tsx                      # Dashboard principal
│   └── globals.css                   # Estilos globales
├── prisma/
│   └── schema.prisma                 # Esquema de base de datos
├── package.json
└── README.md
```

## 🔧 API Endpoints

### Vehículos
- `GET /api/vehiculos` - Obtener todos los vehículos (con filtros)
- `POST /api/vehiculos` - Crear nuevo vehículo
- `GET /api/vehiculos/[id]` - Obtener vehículo específico
- `PUT /api/vehiculos/[id]` - Actualizar vehículo
- `DELETE /api/vehiculos/[id]` - Eliminar vehículo

### Parámetros de Filtrado
- `search`: Búsqueda por texto (placa, marca, modelo)
- `estado`: Filtro por estado actual
- `marca`: Filtro por marca específica

## 🎨 Características de la UI

- **Diseño responsivo**: Optimizado para desktop, tablet y móvil
- **Tema moderno**: Interfaz limpia con Tailwind CSS
- **Navegación intuitiva**: Sidebar con categorías organizadas
- **Estados visuales**: Colores diferenciados para cada estado
- **Formularios inteligentes**: Validación y feedback en tiempo real

## 🚀 Despliegue

### Render (Recomendado)
1. Conectar repositorio a Render
2. Configurar variables de entorno
3. Desplegar automáticamente

### Vercel
1. Conectar repositorio a Vercel
2. Configurar `DATABASE_URL`
3. Desplegar

### Railway
1. Importar proyecto
2. Configurar PostgreSQL
3. Desplegar

## 🔒 Seguridad

- **Validación de datos**: Validación en frontend y backend
- **Sanitización**: Limpieza de inputs
- **Unicidad**: Validación de placa y VIN únicos
- **Manejo de errores**: Respuestas de error apropiadas

## 📊 Funcionalidades Futuras

- [ ] **Autenticación de usuarios**
- [ ] **Roles y permisos**
- [ ] **Notificaciones push**
- [ ] **Integración con WhatsApp Business**
- [ ] **Reportes en PDF/Excel**
- [ ] **Gráficos interactivos**
- [ ] **Módulo de mantenimiento**
- [ ] **Sistema de reservas**
- [ ] **App móvil**

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama para feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o consultas:
- Email: contacto@arrendautos.com
- Documentación: [Wiki del proyecto]

---

**Desarrollado con ❤️ para la gestión eficiente de flotas vehiculares**
