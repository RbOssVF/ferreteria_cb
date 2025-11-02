export const errorHandler = (err, req, res, next) => {
    console.error("Error detectado:", err.message);

    const status = err.status || 500;
    res.status(status).json({
        success: false,
        message: err.message || "Error interno del servidor.",
    });
};
