/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { MuiPhoneNumber } from 'enl-components';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';
import CloseIcon from '@mui/icons-material/Close';

const ContactForm = (props) => {
    const { open, handleClose } = props;
    const [phone, setPhone] = useState('');

    return (
        <Dialog
            open={open}
            onClose={handleClose}
        >
            <DialogTitle>
                <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                    {open == 'edit' ? 'Update Contact' : 'Add new Contact'}
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                <Grid container spacing={2.5}>
                    <Grid item xs={12} lg={6}>
                        <Stack gap={0.5} width={'100%'}>
                            <Typography variant='subtitle2'>
                                First Name
                            </Typography>
                            <TextField
                                fullWidth
                                variant='outlined'
                            />
                        </Stack>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                        <Stack gap={0.5} width={'100%'}>
                            <Typography variant='subtitle2'>
                                Last Name
                            </Typography>
                            <TextField
                                fullWidth
                                variant='outlined'
                            />
                        </Stack>
                    </Grid>
                    <Grid item xs={12}>
                        <Stack gap={0.5} width={'100%'}>
                            <Typography variant='subtitle2'>
                                Carrier
                            </Typography>
                            <TextField
                                fullWidth
                                variant='outlined'
                            />
                        </Stack>
                    </Grid>
                    <Grid item xs={12}>
                        <Stack gap={0.5} width={'100%'}>
                            <Typography variant='subtitle2'>
                                Phone Number
                            </Typography>
                            <MuiPhoneNumber
                                fullWidth
                                value={phone}
                                defaultCountry={"us"}
                                onChange={setPhone}
                                variant='outlined'
                            />
                        </Stack>
                    </Grid>
                    <Grid item xs={12}>
                        <Stack gap={0.5} width={'100%'}>
                            <Typography variant='subtitle2'>
                                Email Address
                            </Typography>
                            <TextField
                                fullWidth
                                variant='outlined'
                                type='email'
                            />
                        </Stack>
                    </Grid>
                    <Grid item xs={12}>
                        <Button
                            variant="contained"
                            size="large"
                            fullWidth
                        >
                            {open == 'edit' ? 'Save Contact' : 'Create Contact'}
                        </Button>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                        <Button
                            variant="outlined"
                            size="small"
                            fullWidth
                            color='error'
                            startIcon={<DeleteOutlineOutlinedIcon />}
                        >
                            Delete Contact
                        </Button>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                        <Button
                            variant="outlined"
                            size="small"
                            fullWidth
                            color='error'
                            startIcon={<BlockOutlinedIcon />}
                        >
                            Block Contact
                        </Button>
                    </Grid>
                </Grid>
            </DialogContent>
        </Dialog>
    )
}

ContactForm.propTypes = {
    open: PropTypes.bool.isRequired || PropTypes.string.isRequired,
    handleClose: PropTypes.func.isRequired
};

export default ContactForm;