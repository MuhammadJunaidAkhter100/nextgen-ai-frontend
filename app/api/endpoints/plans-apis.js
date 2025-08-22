/* eslint-disable */
import client from "../../utils/axios";
import { queryParams } from "./utils";

class PlansApi {
    // Master Plans
    async getMasterPlans(params) {
        return client.get(`/api/plan${queryParams(params)}`);
    }

    async createMasterPlan(body) {
        return client.post(`/api/plan`, body);
    }

    async updateMasterPlan(plan_id, body) {
        return client.put(`/api/plan/${plan_id}`, body);
    }

    async deleteMasterPlan(plan_id) {
        return client.delete(`/api/plan/${plan_id}`);
    }

    // Reseller Plans
    async getResellerPlans(params) {
        return client.get(`/api/reseller/plan${queryParams(params)}`);
    }

    async createResellerPlan(body) {
        return client.post(`/api/reseller/plan`, body);
    }

    async updateResellerPlan(plan_id, body) {
        return client.put(`/api/reseller/plan/${plan_id}`, body);
    }

    async deleteResellerPlan(plan_id) {
        return client.delete(`/api/reseller/plan/${plan_id}`);
    }

    // All Clients Plans
    async getAllClientsPlans(params) {
        return client.get(`/api/reseller/client-plan${queryParams(params)}`);
    }

    async createAllClientsPlan(body) {
        return client.post(`/api/reseller/client-plan`, body);
    }

    async updateAllClientsPlan(plan_id, body) {
        return client.put(`/api/reseller/client-plan/${plan_id}`, body);
    }

    async deleteAllClientsPlan(plan_id) {
        return client.delete(`/api/reseller/client-plan/${plan_id}`);
    }

    // Reseller Client Plans
    async getAllClientsPlans(params) {
        return client.get(`/api/reseller/client-plan${queryParams(params)}`);
    }

    async createAllClientsPlan(body) {
        return client.post(`/api/reseller/client-plan`, body);
    }

    async updateAllClientsPlan(plan_id, body) {
        return client.put(`/api/reseller/client-plan/${plan_id}`, body);
    }

    async deleteAllClientsPlan(plan_id) {
        return client.delete(`/api/reseller/client-plan/${plan_id}`);
    }

    // Assign Plan to Team
    async assignPlan(team_id, body) {
        return client.post(`/api/team/${team_id}/accounts`, body);
    }
}

export const plansApis = new PlansApi();

