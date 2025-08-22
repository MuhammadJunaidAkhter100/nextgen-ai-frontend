/* eslint-disable */
import client from '../../utils/axios';

class AgentV2Api {
    async updateAgentSettings(body) {
        return client.put('/api/agent', body);
    }

    async getAgentDataById(id) {
        return client.get(`/api/agent/${id}`);
    }

    async createInstruction(body) {
        return client.post('/api/instruction', body);
    }

    async deleteInstruction(id) {
        return client.delete(`/api/instruction/${id}`);
    }

    async editInstruction(body, id) {
        return client.put(`/api/instruction/${id}`, body);
    }

    async createVariable(body) {
        return client.post('/api/post_call_variable/', body);
    }
}

export const AgentV2Apis = new AgentV2Api();
