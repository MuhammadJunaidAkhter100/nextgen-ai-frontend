/* eslint-disable */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import CloseIcon from '@mui/icons-material/Close';

const DeletePopup = (props) => {
    const { open, handleClose, loading, onDelete } = props;

    return (
        <Dialog
            open={Boolean(open)}
            onClose={handleClose}
            fullWidth={true}
            maxWidth={'xs'}
        >
            <DialogTitle>
                <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                    Delete Confirmation
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                Are you sure you want to delete <b>"{open?.plan_name}"</b>?
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
                <Button variant="outlined" onClick={handleClose}>
                    Cancel
                </Button>
                <LoadingButton loading={loading} variant="contained" color="error" onClick={() => onDelete(open?.id)}>
                    Delete
                </LoadingButton>
            </DialogActions>
        </Dialog>
    )
}

DeletePopup.propTypes = {
    open: PropTypes.bool.isRequired || PropTypes.string.isRequired,
    handleClose: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

export default DeletePopup
