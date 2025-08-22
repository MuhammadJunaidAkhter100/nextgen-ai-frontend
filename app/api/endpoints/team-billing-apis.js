/* eslint-disable */
import client from "../../utils/axios";
import { queryParams } from "./utils";

class TeamBillingApis {
    // Wallet 
    async getWallet(id) {
        return client.get(`/api/team/${id}/wallet`)
    }

    // Auto Reload
    async setAutoReload(id, body) {
        return client.post(`/api/team/${id}/auto_reload`, body);
    }

    async getAutoReload(id) {
        return client.get(`/api/team/${id}/auto_reload`);
    }

    // Current Plan
    async getCurrentPlan(id) {
        return client.get(`/api/team/${id}/plan`);
    }

    // Buy Credits
    async purchaseCredits(id, body) {
        return client.post(`/api/team/${id}/credit`, body);
    }

    // Get Chargebee Configuration
    async getChargeBeeConfig(id) {
        return client.get(`/api/team/${id}/chargebee_config`);
    }

    // Update Chargebee Configuration
    async updateChargebeeConfig(id, body) {
        return client.post(`/api/team/${id}/chargebee_config`, body);
    }

    // Credit History & Transactions
    async getUsageHistory(team_id, params) {
        return client.get(`/api/team/${team_id}/usage_history${params ? queryParams(params) : ''}`);
    }
    async getTransactionsHistory(team_id, params) {
        return client.get(`/api/team/${team_id}/transactions${params ? queryParams(params) : ''}`);
    }
}

export const teamBillingApis = new TeamBillingApis();
