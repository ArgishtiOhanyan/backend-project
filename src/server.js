const app = require('./app');

const { PORT } = require('./config/env'); 

app.listen(PORT, () => {
    console.log(`Server is running beautifully on http://localhost:${PORT}`);
});