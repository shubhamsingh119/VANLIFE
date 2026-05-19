import {defineConfig} from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
	plugins: [
		react()
	],
	preview: {
		allowedHosts: ["vanlife-6j4l.onrender.com"]
	}
})