const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

const bookingsFile = path.join(__dirname, "bookings.json");

app.post("/api/bookings", (req, res) => {
    const { name, phone, service } = req.body;

    if (!name || !phone || !service) {
        return res.status(400).json({
            message: "Please fill all fields."
        });
    }

    let bookings = [];

    if (fs.existsSync(bookingsFile)) {
        bookings = JSON.parse(
            fs.readFileSync(bookingsFile, "utf8")
        );
    }

    const newBooking = {
        id: Date.now(),
        name,
        phone,
        service,
        date: new Date().toLocaleString()
    };

    bookings.push(newBooking);

    fs.writeFileSync(
        bookingsFile,
        JSON.stringify(bookings, null, 2)
    );

    res.status(201).json({
        message: "Booking submitted successfully!"
    });
});
app.get("/api/bookings", (req, res) => {
    app.put("/api/bookings/:id", (req, res) => {
    let bookings = [];

    if (fs.existsSync(bookingsFile)) {
        bookings = JSON.parse(
            fs.readFileSync(bookingsFile, "utf8")
        );
    }

    const booking = bookings.find(
        b => b.id == req.params.id
    );

    if (!booking) {
        return res.status(404).json({
            message: "Booking not found"
        });
    }

    booking.status = req.body.status;

    fs.writeFileSync(
        bookingsFile,
        JSON.stringify(bookings, null, 2)
    );

    res.json({
        message: "Booking status updated successfully!"
    });
});
    let bookings = [];

    if (fs.existsSync(bookingsFile)) {
        bookings = JSON.parse(
            fs.readFileSync(bookingsFile, "utf8")
        );
    }

    res.json(bookings);
});

app.listen(PORT, () => {
    console.log(`QuickServe running at http://localhost:${PORT}`);
});