import { Router } from "express";
import {
    getWeather,
    getWeatherByCity,
    createWeather,
    deleteWeather,
} from "../controllers/weather.controller.js";

const router = Router();

router.get("/", getWeather);
router.get("/:city", getWeatherByCity);
router.post("/", createWeather);
router.delete("/:id", deleteWeather);

export default router;