# Neon Scientific Calculator

A responsive, futuristic neon-themed advanced scientific calculator built with **HTML, CSS and vanilla JavaScript**.

## Features

- Basic arithmetic: addition, subtraction, multiplication and division
- Trigonometry: `sin`, `cos`, `tan` and inverse functions
- Degree (DEG) and radian (RAD) modes
- Advanced functions: `sqrt`, `log`, `ln`, `abs`, `exp`, `floor`, `ceil`, `round`
- Powers (`x²`, `xʸ`), factorial (`!`), percentage (`%`)
- Constants: π and e
- Parentheses and decimal values
- Calculation history saved in the browser using `localStorage`
- Keyboard support: digits, operators, Enter, Backspace and Escape
- Responsive layout for desktop and mobile

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Start calculating. No build tools or dependencies are required.

You can also use the VS Code **Live Server** extension to preview it locally.

## GitHub upload steps

1. Sign in to [GitHub](https://github.com/).
2. Click **New repository**.
3. Name it `Neon-Scientific-Calculator`.
4. Choose **Public** if you want to showcase it on your profile.
5. Add the description: `A futuristic neon-themed advanced scientific calculator built with HTML, CSS and JavaScript.`
6. Click **Create repository**.
7. Upload `index.html`, `style.css`, `script.js` and `README.md` using **Add file → Upload files**.
8. Commit the upload.

### Optional: publish it with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)` folder, then save.
4. Wait for GitHub Pages to publish. Your site URL will appear in the Pages section.

## Supported expression examples

| Expression | Meaning |
|---|---|
| `sin(30)` | Sine of 30 degrees when DEG is selected |
| `sqrt(81)` | Square root of 81 |
| `log(100)` | Base-10 logarithm |
| `ln(e)` | Natural logarithm of e |
| `5!` | Factorial of 5 |
| `2^8` | 2 raised to the power 8 |
| `(12+8)/4` | Expression with brackets |

## Notes

- Trigonometric functions use the selected DEG/RAD mode.
- Factorial accepts whole numbers from 0 to 170.
- History is stored in the current browser on the current device. Clearing browser site data may remove it.
- This is a learning project, not a certified or safety-critical calculation tool.

## Project structure

```text
Neon-Scientific-Calculator/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

## License

MIT — feel free to learn from, modify and improve this project.
