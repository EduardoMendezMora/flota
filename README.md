# Flota V2 - Sistema de Gestión de Flota

Sistema web moderno para gestionar tu flota de vehículos con Supabase y Next.js.

## 🚀 Características

- ✅ **Gestión de Vehículos**: Agregar, editar y eliminar vehículos
- ✅ **Estado de Flota**: Seguimiento de vehículos activos, en mantenimiento e inactivos
- ✅ **Interfaz Moderna**: Diseño responsive con Tailwind CSS
- ✅ **Base de Datos en Tiempo Real**: Conectado a Supabase
- ✅ **Despliegue en Vercel**: Listo para producción

## 🚀 Configuración Inicial

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### 3. Configuración de Supabase
Las credenciales ya están configuradas en `next.config.js` para tu proyecto:
- URL: `https://yeavqyshoamtfgyyqlyb.supabase.co`
- Anon Key: Configurada automáticamente

## 🚀 Despliegue en Vercel

### Opción 1: Despliegue Automático (Recomendado)

1. **Conecta tu repositorio a Vercel**:
   - Ve a [vercel.com](https://vercel.com)
   - Crea una cuenta o inicia sesión
   - Haz clic en "New Project"
   - Conecta tu repositorio de GitHub/GitLab/Bitbucket

2. **Configura el proyecto**:
   - Framework: Next.js (se detecta automáticamente)
   - Build Command: `npm run build`
   - Output Directory: `.next`

3. **Variables de entorno** (opcional):
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://yeavqyshoamtfgyyqlyb.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Tu anon key

4. **¡Listo!** Vercel desplegará automáticamente tu aplicación

### Opción 2: Despliegue Manual

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Seguir las instrucciones en pantalla
```

## 🔧 Personalización

### Leer una tabla específica
Edita el archivo `index.js` y descomenta/modifica estas líneas:

```javascript
// Reemplaza 'nombre_de_tu_tabla' con el nombre real de tu tabla
const { data, error } = await supabase.from('nombre_de_tu_tabla').select('*');
```

### Usar las funciones en otros archivos
```javascript
const { leerTabla, supabase } = require('./index.js');

// Leer una tabla específica
leerTabla('mi_tabla');
```

## 📊 Funciones disponibles

- `leerBaseDeDatos()`: Lee información general de la base de datos
- `leerTabla(nombreTabla)`: Lee datos de una tabla específica
- `supabase`: Cliente de Supabase para consultas personalizadas

## 🔍 Ejemplos de consultas

```javascript
// Leer todos los registros
const { data, error } = await supabase.from('usuarios').select('*');

// Leer con filtros
const { data, error } = await supabase
  .from('usuarios')
  .select('nombre, email')
  .eq('activo', true);

// Leer con ordenamiento
const { data, error } = await supabase
  .from('usuarios')
  .select('*')
  .order('fecha_creacion', { ascending: false });
```

## ⚠️ Notas importantes

- Usa la **anon key** para operaciones de lectura públicas
- Usa la **service role key** solo para operaciones administrativas
- Nunca compartas tus API keys en código público
- El archivo `.env` debe estar en `.gitignore`

## 🆘 Solución de problemas

### Error de conexión
- Verifica que las credenciales en `.env` sean correctas
- Asegúrate de que tu proyecto Supabase esté activo

### Error de permisos
- Verifica las políticas de seguridad en tu dashboard de Supabase
- Asegúrate de que las tablas tengan permisos de lectura habilitados
