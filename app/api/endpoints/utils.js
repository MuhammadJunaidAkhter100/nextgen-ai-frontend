/* eslint-disable */
export const queryParams = (params) => {
    if (!params) return '';
    return '?' + Object.entries(params).map(([key, val]) => val ? `${key}=${val}` : '')?.filter(Boolean)?.join('&');
}
