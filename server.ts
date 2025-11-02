
import { Request, Response, NextFunction } from 'express'

const express = require('express')
const app = express()

/* Sets view engine to hbs */
app.set('view engine', 'hbs')

// Function called first to ensure that all the i18n files are reloaded successfully before other linked operations.
restoreOverwrittenFilesWithOriginals().then(() => {

    app.post('/api/Users', (req: Request, res: Response, next: NextFunction) => {
        if (req.body.email !== undefined && req.body.password !== undefined && req.body.passwordRepeat !== undefined) {
            if (req.body.email.length !== 0 && req.body.password.length !== 0) {
                req.body.email = req.body.email.trim()
                req.body.password = req.body.password.trim()
                req.body.passwordRepeat = req.body.passwordRepeat.trim()
            } else {
                res.status(400).send(res.__('Invalid email/password cannot be empty'))
            }
        }
        next()
    })

}).catch((err) => {

})
