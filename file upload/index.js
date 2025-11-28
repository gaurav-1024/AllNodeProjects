// Importing required modules
const express = require('express');   // Express is used to create the server and handle routes
const path = require('path');         // Path module helps handle and manipulate file paths
const multer = require('multer');     // Multer is middleware for handling file uploads

// Create an Express app instance
let app = express();

// Serve static files from the "views" folder
// express.static() takes a directory path and serves static files (HTML, CSS, JS, images)
// path.resolve() converts relative path → absolute path
app.use(express.static(path.resolve('./views')));

// Middleware to parse URL-encoded form data (like normal form submissions)
// express.urlencoded([options])
// options: { extended: true/false } → optional; default is false
// When true, allows rich objects and arrays to be encoded
app.use(express.urlencoded());

// -----------------------------------------
// MULTER STORAGE CONFIGURATION
// -----------------------------------------

// multer.diskStorage() defines where and how files will be stored
// It takes an object with two required properties: destination and filename
const storage = multer.diskStorage({

    // destination: tells where to store uploaded files
    // Parameters:
    // 1️⃣ req → the request object
    // 2️⃣ file → the uploaded file info
    // 3️⃣ cb → callback function (cb(error, destinationPath))
    destination: (req, file, cb) => {
        cb(null, "uploads/"); // null means no error; "uploads/" is the folder where file will be saved
    },

    // filename: tells how to name the uploaded file
    // Parameters:
    // 1️⃣ req → request object
    // 2️⃣ file → file object with metadata (originalname, mimetype, etc.)
    // 3️⃣ cb → callback to set the new filename
    filename: (req, file, cb) => {
        // Here we are saving all uploaded files as "hello" + their original extension (like .pdf, .jpg)
        cb(null, "hello" + path.extname(file.originalname));
        // path.extname() extracts the file extension (e.g., '.jpg', '.pdf')
    },
});

// -----------------------------------------
// INITIALIZE MULTER MIDDLEWARE
// -----------------------------------------

// multer({storage}) initializes multer with our custom storage settings
// You can also add other optional configurations like:
//   limits: { fileSize: 2 * 1024 * 1024 }  → to restrict file size (optional)
//   fileFilter: (req, file, cb) => {}       → to filter allowed file types (optional)
const upload = multer({ storage: storage });

// -----------------------------------------
// ROUTES
// -----------------------------------------

// app.get(path, callback)
// Defines a GET route for the given path
// Parameters:
// 1️⃣ path → route URL ('/')
// 2️⃣ callback → function(req, res)
//    req = request object (contains client data)
//    res = response object (used to send response)
app.get('/', (req, res) => {
    // Send an HTML file to the client (frontend)
    res.sendFile(path.resolve("./views/hello.html"));
});

// app.post(path, middleware, callback)
// Defines a POST route (used when a file is uploaded)
// upload.single("resource") is a Multer middleware that handles a single file upload
// Parameters:
//  "resource" → the name attribute from your HTML <input type="file" name="resource" />
// req.file → contains the uploaded file details
// req.body → contains text form fields
app.post('/upload', upload.single("resource"), (req, res) => {
    res.send("hello bhai"); // response after successful upload
});

// -----------------------------------------
// START THE SERVER
// -----------------------------------------

// app.listen(port, callback)
// Parameters:
// 1️⃣ port → the port number to run the server (string or number)
// 2️⃣ callback → optional function that runs when server starts
app.listen('2000', () => {
    console.log("server is starting"); // message to confirm server start
});
