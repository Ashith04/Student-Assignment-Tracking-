function logger(req, res, next) {
    const now = new Date().toISOString()
    console.log(`[${now}] ${req.method} ${req.url}`)
    next()   // pass control to the next middleware/route
}

module.exports = logger