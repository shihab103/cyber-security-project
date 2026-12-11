import api from './apiClient';

export const dashboardService = {
    searchRecords: (search = '') => api.get(`/dashboard/records?search=${encodeURIComponent(search)}`),
    addRecord: (record) => api.post('/dashboard/records', record),
    getAuditLogs: () => api.get('/dashboard/logs')
};