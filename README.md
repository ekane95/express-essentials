# Express Essentials

A simple Express.js server demonstrating essential routing, middleware, and response methods.

## Features

- Basic CRUD operations
- Static file serving
- Route parameters
- Custom middleware
- Built-in middleware (JSON, URL-encoded, static files)
- Route chaining
- Various response methods

## Middleware

### Static Files Middleware
Serves static files from the specified directory.

```javascript
// Serve files from 'public' directory
app.use(express.static('public'));

// Serve files from 'images' with a virtual path prefix
app.use('/images', express.static('images'));
```

### JSON Middleware
Parses incoming requests with JSON payloads.

```javascript
// Parse JSON bodies
app.use(express.json());

// With custom options
app.use(express.json({
  limit: '100kb',  // max body size
  strict: true,    // only accept arrays and objects
  type: 'application/json'  // content-type to parse
}));

// Example route handling JSON
app.post('/api/users', (req, res) => {
  // req.body will be parsed as JSON
  console.log(req.body);
  res.json({ received: true });
});
```

**Sample Request (HTTP):**
```http
POST /api/users HTTP/1.1
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "interests": ["coding", "reading"]
}
```

**Resulting `req.body`:**
```javascript
{
  name: 'John Doe',
  email: 'john@example.com',
  age: 30,
  interests: ['coding', 'reading']
}
```

### URL-encoded Middleware
Parses URL-encoded bodies (as sent by HTML forms).

```javascript
// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Example route handling form data
app.post('/api/subscribe', (req, res) => {
  // req.body will contain the parsed form data
  console.log(req.body);
  res.redirect('/thank-you');
});
```

**Sample Form Submission (HTML):**
```html
<form action="/api/subscribe" method="POST">
  <input name="name" value="John Doe">
  <input name="email" value="john@example.com">
  <input type="checkbox" name="interests" value="coding" checked>
  <input type="checkbox" name="interests" value="reading">
  <button type="submit">Subscribe</button>
</form>
```

**Resulting `req.body` (with extended: true):**
```javascript
{
  name: 'John Doe',
  email: 'john@example.com',
  interests: ['coding']  // Only checked checkboxes are included
}
```

**With extended: false:**
- Only strings or arrays are parsed
- No nested objects
- No type conversion (all values are strings)
- Example: `{ name: 'John', age: '30' }` (note age is a string)

### Custom Middleware
Create your own middleware functions.

```javascript
// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next(); // Pass control to the next middleware
});

// Middleware with path
app.use('/api', (req, res, next) => {
  console.log('API request received');
  next();
});
```

## Response Methods

### `res.json()`
Sends a JSON response. Automatically sets the `Content-Type` header to `application/json`.

```javascript
res.json({ message: 'Hello World' });
```

### `res.send()`
Sends an HTTP response. The body can be a String, Object, Array, or Buffer.

```javascript
res.send('Hello World');
res.send({ message: 'Hello' });
res.send([1, 2, 3]);
```

### `res.download()`
Prompts a file to be downloaded.

```javascript
// Basic usage
res.download('/path/to/file.pdf');

// With custom filename
res.download('/path/to/file.pdf', 'custom-name.pdf');

// With error handling
res.download('/path/to/file.pdf', (err) => {
  if (err) {
    // Handle error
  } else {
    // File sent successfully
  }
});
```

### `res.redirect()`
Redirects to the URL derived from the specified path.

```javascript
// Redirect to a relative path
res.redirect('/new-path');

// Redirect to a full URL
res.redirect('https://example.com');

// Redirect with status code (default is 302)
res.redirect(301, '/new-path');
```

## JSON Data

The server loads data from `./data/mock.json`. The file should contain an array of objects with the following structure:

```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  },
  ...
]
```

## API Endpoints

- `GET /` - Returns all data
- `GET /class/:id` - Get item by ID
- `POST /create` - Create new item
- `PUT /edit` - Update item
- `DELETE /delete` - Delete item

## Static Files

- Public files are served from `/public`
- Images are served from `/images`

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. The server will be running at `http://localhost:5000`

## Development

This project uses:
- Express.js
- Babel for ES6+ support
- Nodemon for development reloading
