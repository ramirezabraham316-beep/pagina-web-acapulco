require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Sesión para el Dashboard
app.use(session({
    secret: 'benito-acapulco-2024',
    resave: false,
    saveUninitialized: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'pug');
app.use(express.static(path.join(__dirname, 'public')));

// --- RUTA PÚBLICA (LANDING) ---
app.get('/', (req, res) => res.render('index'));

app.post('/enviar-reporte', async (req, res) => {
    // 1. Extraemos 'seccion' del formulario
    const { nombre, whatsapp, cp, colonia, problema, rubro, seccion } = req.body;

    const { error } = await supabase
        .from('reportes_colonias')
        .insert([{ 
            nombre, 
            whatsapp, 
            codigo_postal: cp, 
            colonia, 
            problema, 
            rubro,
            // 2. Mapeamos 'seccion' a la columna de la base de datos
            seccion_electoral: seccion 
        }]);
    
    if (error) {
        console.error("Error Supabase:", error);
        return res.redirect('/?status=error');
    }
    res.redirect('/?status=success');
});

app.post('/enviar-reporte-radar', async (req, res) => {
    const { cp, colonia, problema, whatsapp, seccion, nombre, rubro } = req.body;

    const { data, error } = await supabase
        .from('reportes_colonias')
        .insert([
            { 
                codigo_postal: cp, 
                colonia, 
                problema, 
                whatsapp, 
                seccion_electoral: seccion, 
                nombre, 
                rubro 
            }
        ]);

    if (error) return res.status(500).json({ success: false, message: error.message });
    res.json({ success: true });
});

// --- LOGIN ---
app.get('/login', (req, res) => res.render('login'));
app.get('/hola-aca', (req, res) => res.render('hola-aca'));

app.post('/auth', async (req, res) => {
    const { email, password } = req.body;
    const { data: usuario } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

    if (usuario) {
        req.session.userId = usuario.id;
        return res.redirect('/dashboard');
    }
    res.redirect('/login?error=1');
});

// Middleware de seguridad
const authRequired = (req, res, next) => {
    if (!req.session.userId) return res.redirect('/login');
    next();
};

// --- DASHBOARD ---
app.get('/dashboard', authRequired, async (req, res) => {
    const { data: reportes, error } = await supabase
        .from('reportes_colonias')
        .select('*')
        .order('created_at', { ascending: false });

    const reportesSeguros = reportes || [];
    const rubrosContador = {};
    const coloniasContador = {};

    reportesSeguros.forEach(r => {
        const rubro = r.rubro || 'No especificado';
        const colonia = r.colonia || 'No especificada';
        rubrosContador[rubro] = (rubrosContador[rubro] || 0) + 1;
        coloniasContador[colonia] = (coloniasContador[colonia] || 0) + 1;
    });

    res.render('dashboard', { 
        reportes: reportesSeguros, 
        statsRubros: rubrosContador, 
        statsColonias: coloniasContador,
        total: reportesSeguros.length
    });
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

app.listen(3000, () => console.log('Servidor listo en http://localhost:3000'));