/* eslint-disable */
import client from '../../utils/axios';
import axios from 'axios';
class KnowledgeBaseApis {
    async getKnowledgeBaseData(team_id) {
        return client.get(`/api/knowledge-bases/${team_id}`);
    }
    async postKnowledgeBaseConfiguration(body) {
        return axios.post(`https://pleasantly-up-elf.ngrok-free.app/api/knowledge-base/create-knowledge`, body);
    }
}


export const KnowledgeBaseApi = new KnowledgeBaseApis();
