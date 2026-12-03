# Hotel and Resort Capstone

A React capstone project with front-end code in `src/` and an `api/` directory. Run `npm ci` from the project root to install the locked dependencies, then use the commands below.

## Portfolio demo

**[Open Tawi-Tawi Haven Hotel](https://rovm.netlify.app/apps/tawi-tawi-haven/)**

The frontend demo has three sample rooms, guest limits, check-in and check-out validation, live nightly pricing in Philippine pesos, and a simulated confirmation. It runs in the browser and requests no personal information. Refreshing resets the form.

### Build and publish

```sh
npm ci
npm run build:demo
```

Serve `demo-dist/` with a static web server to preview the result. The build includes only the demo page, compiled frontend assets, and demo images. Publish the contents of `demo-dist/` into `apps/tawi-tawi-haven/` in the [portfolio repository](https://github.com/rmartin20xx/richard-oliver-martin-portfolio). The demo uses relative assets and in-page anchors, so it can run under that path without a rewrite rule. The PHP-backed application remains available through the standard development commands below.

## Local development

Run `npm ci`, then `npm start` to open the React frontend at `http://localhost:3000`.

The Home page works without the backend. The Rooms and Booking pages fetch inventory from the PHP API in `api/`, which requires PHP with MySQLi and a MySQL database. Serve the API at `http://localhost/hotel_resort_final/api` for the default development setup. Set `REACT_APP_API_BASE_URL` in an ignored `.env.local` file if your API is at a different path, then restart React.

Production builds default to `/api`. A deployment that serves React and PHP from different origins also requires matching CORS settings on the PHP host. Configure SPA routing so requests for `/rooms` and `/booking` serve the React entry point.

The source tree has a legacy PHP admin area and SQL/CSV exports in `public/php/`. Create React App copies that directory into `build/`. Exclude it from any static website upload and use a separate, sanitized development database for backend testing.

Run `CI=true npm test -- --watchAll=false --runInBand` to check the frontend with mocked API responses. A live PHP/MySQL setup is needed to verify saving bookings.

## Development with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

