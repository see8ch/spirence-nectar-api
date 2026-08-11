// Import credentials from separate file
// For production, update config.credentials.js with actual credentials
import { API_USER, API_PASSWORD } from './config.credentials.js';

export { API_USER, API_PASSWORD };

// API Configuration
export const API_CONFIG = {
    SITE_URL: 'https://app.spirencewellness.com',
    BASE_PATH: '/nectar',
    
    // Get endpoint URLs
    getEndpoints() {
        const base = this.SITE_URL + this.BASE_PATH;
        return {
            courses: `${base}/courses`,
            course: (id) => `${base}/course/${id}`,
            session: (id) => `${base}/session/${id}`,
            seminars: `${base}/seminars`,
            seminar: (id) => `${base}/seminar/${id}`,
            coachings: `${base}/coachings`,
            coaching: (id) => `${base}/coaching/${id}`
        };
    }
};