# Assignment 1: BMI Calculator with Node.js

**Name:** Zholdybek Nurbakyt
**Group:** SE-2510

## Objective
Build a BMI calculator web service with Node.js and Express. The user enters weight and height, the server calculates the BMI and shows the result with a color-coded category.

## Project structure
- `server.js` – Express server and routes
- `public/index.html` – HTML form
- `public/style.css` – styles and category colors
- `public/script.js` – input check in the browser

## How to run
npm install
node server.js
Open http://localhost:3000

## Step 1: Create a Node.js project
I created the project with `npm init -y` and installed Express with `npm install express`.

![Step 1](screenshots/step1.png)

## Step 2: Create an Express server
I created `server.js` with an Express app that listens on port 3000.

![Step 2](screenshots/step2.png)

## Step 3: Middleware
I added `express.urlencoded({ extended: true })` so form data is available in `req.body`, and `express.static` to serve the files from the `public` folder.

## Step 4: GET / route
The `GET /` route sends the HTML form where the user enters weight and height.

![Step 4](screenshots/step4.png)

## Step 5: POST /calculate-bmi route
The route reads weight and height from `req.body` and checks that both are present, finite numbers and greater than 0. If not, it returns status 400 with an error message. Then it calculates BMI = weight / height² and finds the category:
- Underweight: BMI < 18.5
- Normal weight: 18.5 – 24.9
- Overweight: 25 – 29.9
- Obese: 30 and above

![Step 5 error](screenshots/step5-error.png)

## Step 6: User interface
I added CSS for the layout, inputs and buttons. The result is color-coded: blue for Underweight, green for Normal, yellow for Overweight, red for Obese. `script.js` checks the inputs in the browser and shows a message if they are not positive numbers.

![Form](screenshots/step6-form.png)
![Validation](screenshots/step6-validation.png)
![Underweight](screenshots/step6-underweight.png)
![Normal](screenshots/step6-normal.png)
![Overweight](screenshots/step6-overweight.png)
![Obese](screenshots/step6-obese.png)

## Summary
This assignment was been so cool but in the same time hard,because i haved many problems with correctly installations of node.