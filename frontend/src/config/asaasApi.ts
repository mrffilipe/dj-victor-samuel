import axios from "axios";

const FIREBASE_FUNCTION_URL =
	"http://127.0.0.1:5001/dj-victor-samuel-v2/us-central1/asaasProxy";

const asaasApi = axios.create({
	baseURL: FIREBASE_FUNCTION_URL,
	headers: {
		"Content-Type": "application/json",
		"User-Agent": "victor-sam-sandbox",
	},
	timeout: 60000,
});

export default asaasApi;
