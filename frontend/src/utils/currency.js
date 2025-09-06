// Simple currency formatting utility for displaying INR values
// Assumes incoming amounts are in USD and converts using a fixed rate

const USD_TO_INR_RATE = 83; // Adjust as needed

export const usdToInr = (amountUsd) => {
	if (typeof amountUsd !== 'number' || isNaN(amountUsd)) {
		return 0;
	}
	return amountUsd * USD_TO_INR_RATE;
};

export const formatINR = (amountUsd) => {
	const amountInr = usdToInr(amountUsd);
	try {
		return new Intl.NumberFormat('en-IN', {
			style: 'currency',
			currency: 'INR',
			maximumFractionDigits: 0,
			minimumFractionDigits: 0
		}).format(amountInr);
	} catch (e) {
		// Fallback formatting
		return `₹${Math.round(amountInr).toLocaleString('en-IN')}`;
	}
};

export default formatINR;


