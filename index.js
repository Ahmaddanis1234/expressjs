import express from "express";

const app = express();

app.use(express.json());

// DUMMY DATA 
let dataDummy = [
    { id: 1, title: "indo", status: "Available" },
    { id: 2, title: "japan", status: "Available" },
    { id: 3, title: "english", status: "Available" },
    { id: 4, title: "math", status: "Available" },
];


app.get("/books", (req, res) => {
    res.status(200).json({
        buku: dataDummy
    });
});


app.get("/books/:id", (req, res) => {
    const { id } = req.params;
    const userID = dataDummy.find((item) => item.id == id);

    if (!userID) {
        return res.status(404).json({
            msg: "Book Not Available"
        });
    }

    console.log(userID);
    res.status(200).json({
        buku: userID
    });
});


app.post("/books", (req, res) => {
    const { title } = req.body;
    try {
        dataDummy.push({
            id: dataDummy.length + 1,
            title: title,
            status: "Available"
        });

        res.status(201).json({
            msg: "New Book Added",
            data: dataDummy.at(-1)
        });
    } catch (error) {
        res.status(500).json({
            msg: error,
        });
    }
});


app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    dataDummy = dataDummy.filter((item) => item.id !== id);

    res.status(200).json({
        msg: "Book Successfully Deleted"
    });
});


app.put("/books/:id/pinjam", (req, res) => {
    const { id } = req.params;
    const book = dataDummy.find((item) => item.id == id);

    if (!book) return res.status(404).json({ msg: "Book Not Found" });

    if (book.status === "Borrowed") {
        return res.status(400).json({ msg: "Book Already Borrowed" });
    }

    book.status = "Borrowed";

    res.status(200).json({
        msg: "Book Successfully Borrowed",
        data: book,
    });
});


app.put("/books/:id/kembalikan", (req, res) => {
    const { id } = req.params;
    const book = dataDummy.find((item) => item.id == id);

    if (!book) return res.status(404).json({ msg: "Book Not Found" });

    book.status = "Available";

    res.status(200).json({
        msg: "Book Successfully Returned",
        data: book,
    });
});

app.listen(5500, () => {
    console.log("Running on http://localhost:5500");
});
