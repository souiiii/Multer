import express from "express";
import path from "path";
import multer from "multer";
const app = express();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    return cb(null, `${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage: storage });

const PORT = 8000;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => res.render("homepage"));

app.post("/upload", upload.single("profileImage"), (req, res) => {
  if (!req.file) return res.render("homepage", { received: false });
  console.log(req.file);
  return res.redirect("/");
});

app.listen(PORT, () => console.log("server started"));
