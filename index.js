const { createClient } = require('@supabase/supabase-js');

// Configuración directa de Supabase
const supabaseUrl = 'https://yeavqyshoamtfgyyqlyb.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InllYXZxeXNob2FtdGZneXlxbHliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzNTY3NjQsImV4cCI6MjA2OTkzMjc2NH0.RDkRmCYMTGgOkAnIakUR9LjlotSLstOJOuIXyNoKbFw';

console.log('🔍 Configuración de Supabase:');
console.log('URL:', supabaseUrl ? '✅ Configurada' : '❌ No configurada');
console.log('KEY:', supabaseKey ? '✅ Configurada' : '❌ No configurada');

// Crear cliente de Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

async function leerBaseDeDatos() {
  try {
    console.log('🔍 Conectando a Supabase...');
    
    // Intentar leer algunas tablas comunes para detectar qué tablas existen
    console.log('\n📋 Intentando detectar tablas...');
    
    const tablasComunes = [
      'users', 'usuarios', 'clientes', 'customers', 'productos', 'products',
      'ventas', 'sales', 'pedidos', 'orders', 'vehiculos', 'vehicles',
      'conductores', 'drivers', 'flota', 'fleet', 'mantenimientos', 'maintenance'
    ];
    
    const tablasEncontradas = [];
    
    for (const tabla of tablasComunes) {
      try {
        const { data, error } = await supabase
          .from(tabla)
          .select('*')
          .limit(1);
        
        if (!error) {
          tablasEncontradas.push(tabla);
          console.log(`✅ Tabla encontrada: ${tabla}`);
        }
      } catch (e) {
        // Tabla no existe, continuar
      }
    }
    
    if (tablasEncontradas.length > 0) {
      console.log(`\n📊 Tablas encontradas: ${tablasEncontradas.join(', ')}`);
      
      // Leer datos de la primera tabla encontrada
      const primeraTabla = tablasEncontradas[0];
      console.log(`\n📖 Leyendo datos de la tabla: ${primeraTabla}`);
      
      const { data, error } = await supabase
        .from(primeraTabla)
        .select('*')
        .limit(5);
      
      if (error) {
        console.error(`❌ Error al leer ${primeraTabla}:`, error.message);
      } else {
        console.log(`✅ Datos de ${primeraTabla}:`);
        console.log(JSON.stringify(data, null, 2));
      }
    } else {
      console.log('\n⚠️  No se encontraron tablas comunes.');
      console.log('💡 Para leer una tabla específica, usa la función leerTabla("nombre_de_tu_tabla")');
    }

    console.log('\n✅ Conexión exitosa a Supabase!');
    
  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

// Función para leer una tabla específica
async function leerTabla(nombreTabla) {
  try {
    console.log(`📖 Leyendo tabla: ${nombreTabla}`);
    
    const { data, error } = await supabase
      .from(nombreTabla)
      .select('*')
      .limit(10); // Limitar a 10 registros para evitar sobrecarga
    
    if (error) {
      console.error(`❌ Error al leer la tabla ${nombreTabla}:`, error.message);
      return null;
    }
    
    console.log(`✅ Datos de ${nombreTabla}:`);
    console.log(data);
    return data;
    
  } catch (error) {
    console.error(`❌ Error al leer la tabla ${nombreTabla}:`, error.message);
    return null;
  }
}

// Ejecutar la función principal
leerBaseDeDatos();

// Exportar funciones para uso en otros archivos
module.exports = {
  supabase,
  leerTabla,
  leerBaseDeDatos
};
