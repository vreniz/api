import Weather from "../models/weather.model.js";

// GET /api/weather — obtener todos los registros
export const getWeather = async (req, res) => {
    try {
        const data = await Weather.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener datos", error });
    }
};

// GET /api/weather/:city — buscar por ciudad
export const getWeatherByCity = async (req, res) => {
    try {
        const { city } = req.params;
        const data = await Weather.findOne({ city });

        if (!data) {
            return res.status(404).json({ message: "Ciudad no encontrada" });
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar ciudad", error });
    }
};

// POST /api/weather — guardar un nuevo registro
export const createWeather = async (req, res) => {
    try {
        const { city, temperature, description, humidity } = req.body;

        const newWeather = new Weather({
            city,
            temperature,
            description,
            humidity,
        });

        const saved = await newWeather.save(); // aquí se guarda en MongoDB
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ message: "Error al guardar datos", error });
    }
};

// DELETE /api/weather/:id — eliminar por ID
export const deleteWeather = async (req, res) => {
    try {
        const { id } = req.params;
        await Weather.findByIdAndDelete(id);
        res.json({ message: "Registro eliminado" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar", error });
    }
};