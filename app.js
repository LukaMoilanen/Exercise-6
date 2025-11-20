import express from 'express'
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import dataRouter from './routes/data.js'
const port = 3000
const app = express()

const swaggerDocument = YAML.load('./swagger.yaml');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.json())
app.use('/data', dataRouter)

app.listen(port, ()=>{
    console.log('Listening on port 3000')
    console.log(`Swagger UI running on http://localhost:3000/api-docs`);
})

export default app