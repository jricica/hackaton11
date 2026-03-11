const API_BASE_URL = 'http://localhost:8000/api';

export const aiService = {
    async explainMetric(metric: string) {
        // Para simplificar el hackathon, asumimos que no hay token o se maneja por cookies/session si no existe localStorage
        // Si necesitas JWT, aquí se agregaría el header Authorization
        try {
            const response = await fetch(`${API_BASE_URL}/ai/explain-metric`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // 'Authorization': `Bearer ${localStorage.getItem('access')}`
                },
                body: JSON.stringify({ metric }),
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching AI explanation:', error);
            return { explanation: 'Lo siento, no pude obtener una explicación en este momento.' };
        }
    }
};

export const assetService = {
    async getAssetMetrics(assetId: number) {
        try {
            const response = await fetch(`${API_BASE_URL}/assets/${assetId}/metrics`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching asset metrics:', error);
            return null;
        }
    },
    async getTopMovers() {
        try {
            const response = await fetch(`${API_BASE_URL}/assets/top_movers/`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching top movers:', error);
            return [];
        }
    },
    async getIndices() {
        try {
            const response = await fetch(`${API_BASE_URL}/assets/indices/`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching indices:', error);
            return [];
        }
    }
};

export const portfolioService = {
    async getPortfolios() {
        try {
            const response = await fetch(`${API_BASE_URL}/portfolios/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    // 'Authorization': `Bearer ${localStorage.getItem('access')}`
                },
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching portfolios:', error);
            return [];
        }
    }
};
export const analyticsService = {
    async getSignals() {
        try {
            const response = await fetch(`${API_BASE_URL}/analytics/signals`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching signals:', error);
            return [];
        }
    }
};
