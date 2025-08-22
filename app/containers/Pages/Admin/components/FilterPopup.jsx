import React from 'react';
import PropTypes from 'prop-types';
import Popover from '@mui/material/Popover';
import { Box, Stack, Button, Typography } from '@mui/material';
import useStyles from './comps-jss';

const FilterPopup = (props) => {
    const { classes, cx } = useStyles();
    const { open, handleClose, onRest, onApply, children } = props;
    return (
        <Popover
            anchorEl={open}
            open={Boolean(open)}
            onClose={handleClose}
            disableScrollLock
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
        >
            <Box sx={{
                p: 2,
                minWidth: 320,
                maxWidth: 320,
            }}>
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Filters
                </Typography>
                {children}
            </Box>

            {/* Buttons */}
            <Stack direction={'row'} justifyContent={'flex-end'} gap={1} sx={{
                borderTop: 1,
                borderColor: 'divider',
                px: 2,
                py: 1.5,
            }}>
                <Button size='small' variant="outlined" className={classes.smallBtn} color="error" onClick={onRest}>
                    Reset
                </Button>
                <Button size='small' variant="contained" className={classes.smallBtn} onClick={onApply}>
                    Apply
                </Button>
            </Stack>
        </Popover>
    )
}

FilterPopup.propTypes = {
    open: PropTypes.object.isRequired,
    handleClose: PropTypes.func.isRequired,
    onApply: PropTypes.func.isRequired,
    onRest: PropTypes.func.isRequired,
    children: PropTypes.node,
};

export default FilterPopup
