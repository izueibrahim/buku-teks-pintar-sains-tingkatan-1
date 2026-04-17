# Buku Teks Pintar Sains Tingkatan 1

A Proof of Concept (POC) for an interactive digital science textbook.

## How to Run

Because this project uses `fetch` to load JSON data, opening the `index.html` file directly in your browser will result in **CORS errors** and the content won't load.

To run the project properly, you need to use a local web server:

### Option 1: Using Python (Recommended for Mac)
Open your Terminal and run:
```bash
python3 -m http.server -d public
```
Then, open your browser and go to: `http://localhost:8000`

### Option 2: Using Node.js (If installed)
Run:
```bash
npm run dev
```
Then, open your browser and go to: `http://localhost:3000` (or the port shown in the terminal).
