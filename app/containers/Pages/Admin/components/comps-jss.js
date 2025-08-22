/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles()((theme, _params, classes) => ({
    input: {
        '.MuiInputBase-root:has(.MuiInputAdornment-positionStart)': {
            paddingLeft: 0,
        },
        '.MuiInputAdornment-root': {
            svg: {
                fontSize: 20
            }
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
    },
    formWrapper: {
        h6: {
            fontSize: 13,
            fontWeight: 500
        }
    },
    menuItem: {
        [`&.${classes.error}`]: {
            color: theme.palette.error.main,
            '.MuiSvgIcon-root': {
                color: theme.palette.error.main,
            }
        },
        fontSize: 14,
        '.MuiListItemIcon-root': {
            minWidth: 26,
        },
        '.MuiSvgIcon-root': {
            fontSize: 16,
        }
    },
    smallBtn: {
        fontSize: 13,
        height: 'auto',
        minHeight: 'unset',
        minWidth: 'unset',
        paddingBlock: 2,
    }
}));

// TODO jss-to-tss-react codemod: usages of this hook outside of this file will not be converted.
export default useStyles;
