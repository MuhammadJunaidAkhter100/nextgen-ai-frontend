/* eslint-disable */
import client from "../../utils/axios";

class PhoneNumberApis {
  async getInternalPhoneNumbers(id) {
    return client.get(`/api/active_internal_phone_numbers/${id}`);
  }
  async getExternalPhoneNumbers(id) {
    return client.get(`/api/active_external_twilio_phone_numbers/${id}`);
  }
}

export const phoneNumberApis = new PhoneNumberApis();
