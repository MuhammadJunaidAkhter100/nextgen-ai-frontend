/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import { makeStyles } from 'tss-react/mui';
import { alpha } from '@mui/material/styles';

const useStyles = makeStyles()((theme, _params, classes) => ({
    input: {
        '.MuiInputBase-root:has(.MuiInputAdornment-positionStart)': {
            paddingLeft: 0,
        },
        '.MuiInputBase-input': {
            paddingInline: theme.spacing(1.5)
        },
        '.MuiInputAdornment-positionStart': {
            borderRight: '1px solid',
            borderColor: theme.palette.divider,
            width: 'fit-content',
            height: '39px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingBlock: theme.spacing(1),
            paddingInline: theme.spacing(1),
            marginRight: theme.spacing(1.5),
        },
        '.MuiInputAdornment-positionEnd': {
            borderLeft: '1px solid',
            borderColor: theme.palette.divider,
            width: 'fit-content',
            height: '39px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingBlock: theme.spacing(1),
            paddingInline: theme.spacing(2),

        }
    },
    inputEndAdornment: {
        borderLeft: '1px solid',
        borderColor: theme.palette.divider,
        height: '100%',
        width: 'fit-content',
        paddingInline: theme.spacing(2),
        paddingBlock: theme.spacing(1),
    }
}));

// TODO jss-to-tss-react codemod: usages of this hook outside of this file will not be converted.
export default useStyles;
