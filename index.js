const express = require('express') 
const path = require('path');
const cookieParser = require('cookie-parser');
const methodOverride = require('method-override');

const app = express();
const port = 3000;

const renderRoutes = require('./backend/routes/renderRoutes');
const userRoutes   = require('./backend/routes/userRoutes');
const ticketRoutes = require('./backend/routes/ticketRoutes');
const productRoutes = require('./backend/routes/productRoutes');
const ventasRoutes = require('./backend/routes/ventasRoutes');

app.set('view engine', 'ejs');
app.set('views', __dirname + '/frontend/view');

app.use(express.json());
app.use(methodOverride('_method'));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'frontend/public')));

app.use('/', renderRoutes);
app.use('/', userRoutes);
app.use('/', ticketRoutes);
app.use('/', productRoutes);
app.use('/', ventasRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'public', 'index.html'));
});

app.use((req, res, next) => {
    res.status(404).send('Página no encontrada');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});