/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			fontFamily: {
				// Use 'patrick-hand' as the class name
				sans: ['"Patrick Hand"', 'sans-serif']
			}
		}
	},
	plugins: []
};
