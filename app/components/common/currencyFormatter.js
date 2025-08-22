/* eslint-disable */
import React from 'react';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import CurrencyPoundOutlinedIcon from '@mui/icons-material/CurrencyPoundOutlined';
import EuroSymbolOutlinedIcon from '@mui/icons-material/EuroSymbolOutlined';

const currencySymbol = {
    USD: '$',
    EURO: '€',
    POUNDS: '£',
    AED: 'AED',
    DINAR: 'DINAR',
}
const currencyIcons = {
    USD: <AttachMoneyOutlinedIcon fontSize='inherit' />,
    EURO: <EuroSymbolOutlinedIcon fontSize='inherit' />,
    POUNDS: <CurrencyPoundOutlinedIcon fontSize='inherit' />,
    AED: 'AED',
    DINAR: 'DINAR',
}
const canShowLeft = ['USD', 'EURO', 'POUNDS'];

export const formatCurrency = (amount, curr) => {
    if (!amount) return ''
    if (!curr) return `$${amount?.toLocaleString()}`
    if (canShowLeft?.includes(curr)) {
        return `${currencySymbol[curr]}${amount?.toLocaleString()}`
    }
    return `${amount?.toLocaleString()}${currencySymbol[curr]}`
}

export const inputFieldCurrencySymbol = (curr) => {
    return {
        currencySymbol: currencyIcons[curr] ? currencyIcons[curr] : '',
        isAdornmentLeft: Boolean(canShowLeft?.includes(curr)),
    }
}