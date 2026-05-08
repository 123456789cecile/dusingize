import express from "express";
import sequelize from "./src/config/db.js";
import userRoutes from "./src/routes/users.js";
import authRoutes from "./src/routes/authes.js";
import productRoutes from "./src/routes/product.js";
import orderRoutes from "./src/routes/orders.js";
import shopRoutes from "./src/routes/shop.js";
import dotenv from "dotenv";
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import cors from 'cors';

dotenv.config();

const swaggerFile = JSON.parse(fs.readFileSync('./swagger-output.json', 'utf8'));

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({ origin: "http://localhost:5173"}));
app.use(express.json());

// Routes
app.use("/api", userRoutes);
app.use("/api", productRoutes);
app.use("/api", orderRoutes);
app.use("/api", shopRoutes);
app.use("/api", authRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

sequelize.authenticate()
    .then(() => sequelize.sync())
    .then(() => {
        app.listen(PORT, () => {
            console.log("Database connected successfully💯💯💯💯💯💯💯");
            console.log(`our server is running on http://localhost:${PORT}`);
            // Updated to use the actual PORT variable
            console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
        });
    })
    .catch((err) => {
        console.log("Server failed to start⚠️⚠️⚠️⚠️⚠️", err);
        process.exit(1);
    });
