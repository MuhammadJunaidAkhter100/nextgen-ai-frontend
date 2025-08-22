import React, { useState, useMemo } from 'react';
// ui
import {
    Stack,
    IconButton,
    Typography,
    Avatar,
} from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import {
    TextField,
    InputAdornment,
} from '@mui/material';
import AddCardIcon from '@mui/icons-material/AddCard';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import CloseIcon from '@mui/icons-material/Close';
import useStyles from '../billing-jss';
// integration
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../../redux/slices/teamIdSlice';
import { teamBillingApis } from '../../../../api/endpoints/team-billing-apis';
import axios from 'axios';

const AddCredit = ({ open, handleClose, currentPlan, refetchWallet }) => {
    const { classes } = useStyles();
    const teamId = useSelector(slicedSelectedTeamId);
    const [loading, setLoading] = useState(false);
    const [values, setValues] = useState({ amount: null, credit: null });
    const [error, setError] = useState('');

    const conversionRate = useMemo(() => {
        return currentPlan?.conversion_rate || 100
    }, [currentPlan]);

    const handleChnageAmount = (e, key) => {
        const value = e.target.value;
        setError(value ? '' : 'Please enter Amount or Credit!');
        if (key === 'amount') {
            setValues({ credit: (value * conversionRate), amount: value || '' });
        }
        if (key === 'credit') {
            setValues({ amount: (value / conversionRate), credit: value || '' });
        }
    }

    const updateWallet = async (amount) => {
        setLoading(true);
        try {
            await teamBillingApis.purchaseCredits(teamId, { credit_amount: amount });
            handleClose();
            refetchWallet();
        } catch (err) {
            console.error('Update Wallet:', { err });
        } finally {
            setLoading(false);
        }
    }

    const getHostedPage = async (amount) => {
        setLoading(true);
        try {
            const chargeBeeInstance = window?.Chargebee?.init({ site: process.env.REACT_APP_CHARGEBEE_SITE });
            if (!chargeBeeInstance) throw new Error("Chargebee instance initialization failed");

            const params = {
                amount: amount,
                charge_type: "recharge"
            };

            const response = await axios.get(
                `${process.env.REACT_APP_FLASK_APP_URL}/api/team/${teamId}/chargebee/hosted_page`,
                { params }
            );

            const data = response.data;

            chargeBeeInstance.openCheckout({
                hostedPage: () => Promise.resolve(data),
                success: (hostedPageId) => {
                    updateWallet(amount);
                    console.log("Hosted Page ID:", hostedPageId);
                },
                close: () => {
                    console.info("Checkout exited by user");
                },
                step: (step) => {
                    console.info("Checkout step:", step);
                },
            });
        } catch (error) {
            console.error("Checkout Error:", error.message || error);
        } finally {
            setLoading(false);
        }
    };

    const onAddCredit = (amount) => {
        if (!amount) {
            setError('Please enter Amount or Credit!');
            return
        }
        getHostedPage(amount);
    }

    return (
        <Dialog
            open={Boolean(open)}
            onClose={handleClose}
            fullWidth
            maxWidth={'sm'}
        >
            <DialogTitle>
                <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                    <Stack
                        direction={'row'}
                        alignItems={'center'}
                        gap={1}
                    >
                        <Avatar sx={{
                            backgroundColor: 'background.default',
                            width: 44,
                            height: 44,
                            color: 'primary.main'
                        }}>
                            <AddCardIcon fontSize='small' />
                        </Avatar>
                        <Typography variant='h5' fontWeight={600} fontSize={20}>
                            Add Credit
                        </Typography>
                    </Stack>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                <Stack gap={2.5} width={'100%'}>
                    <Stack gap={0.5} width={'100%'}>
                        <Typography variant='subtitle2'>
                            Amount
                        </Typography>
                        <TextField
                            fullWidth
                            variant='outlined'
                            type='number'
                            className={classes.input}
                            value={values?.amount || ''}
                            onChange={(e) => handleChnageAmount(e, 'amount')}
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><AttachMoneyIcon fontSize='small' /></InputAdornment>,
                                endAdornment: <InputAdornment position="end">USD</InputAdornment>,
                            }}
                        />
                    </Stack>
                    <Stack gap={0.5} width={'100%'}>
                        <Typography variant='subtitle2'>
                            Total Credit
                        </Typography>
                        <TextField
                            className={classes.input}
                            fullWidth
                            variant='outlined'
                            type='number'
                            value={values?.credit || ''}
                            onChange={(e) => handleChnageAmount(e, 'credit')}
                        />
                        {error ? (
                            <Typography variant="caption" color="error">
                                {error}
                            </Typography>
                        ) : null}
                    </Stack>
                    <LoadingButton
                        variant='contained'
                        color='success'
                        size='large'
                        startIcon={<AddCircleIcon fontSize='small' />}
                        style={{ marginTop: "10px" }}
                        loading={loading}
                        onClick={() => onAddCredit(values?.amount)}
                    >
                        Add credits
                    </LoadingButton>
                </Stack>
            </DialogContent>
        </Dialog>
    )
}

export default AddCredit
