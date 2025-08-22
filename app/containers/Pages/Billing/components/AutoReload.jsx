import React, { useState, useEffect, useMemo } from 'react';
import { teamBillingApis } from '../../../../api/endpoints/team-billing-apis';
import { useForm } from 'react-hook-form';
import { Papper } from 'enl-components';
import {
    Stack,
    Typography,
    Avatar,
    Box,
    Grid,
    Button,
    Snackbar, Alert,
    CircularProgress
} from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import {
    Tooltip,
} from '@mui/material';
import {
    TextField,
    InputAdornment,
} from '@mui/material';
import CachedIcon from '@mui/icons-material/Cached';
import InfoIcon from '@mui/icons-material/Info';
import TollIcon from '@mui/icons-material/Toll';
import { inputFieldCurrencySymbol, formatCurrency } from '../../../../components/common/currencyFormatter';
import useStyles from '../billing-jss';
// integration
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../../redux/slices/teamIdSlice';

const AutoReload = ({ currentPlan }) => {
    const { classes } = useStyles();
    const teamId = useSelector(slicedSelectedTeamId);
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();
    const [isEnabled, setIsEnabled] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [getLoading, setGetLoading] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(null);

    const updateValues = (values) => {
        setIsEnabled(values?.auto_reload_enabled);
        setValue('threshold', values?.threshold);
        setValue('reload_amount', values?.reload_amount);
    }

    const currency = useMemo(() => {
        return {
            rate: currentPlan?.conversion_rate || 100,
            symbol: currentPlan?.currency || 'USD',
        }
    }, [currentPlan]);

    const { isAdornmentLeft, currencySymbol } = useMemo(() => {
        return inputFieldCurrencySymbol(currency?.symbol);
    }, [currency]);

    const preDefinedButton = useMemo(() => {
        return [20, 50, 100, 200, 500, 1000, 2000].map((num) => (
            { label: `${(num * currency?.rate).toLocaleString()} Credits / ${formatCurrency(num, currency?.symbol)}`, reload: num }
        ));
    }, [currency]);

    const fetchDetails = async () => {
        if (!teamId) return
        setGetLoading(true);
        try {
            const response = await teamBillingApis.getAutoReload(teamId);
            updateValues(response?.data);
        } catch (err) {
            console.error('Auto Reload:', { err });
        } finally {
            setGetLoading(false);
        }
    };

    useEffect(() => {
        fetchDetails();
    }, [teamId]);

    const onSubmit = async (values) => {
        setIsLoading(true);
        setOpenSnackbar(null);
        const payload = {
            auto_reload_enabled: isEnabled,
            ...values,
        }
        try {
            const response = await teamBillingApis.setAutoReload(teamId, payload);
            updateValues(response?.data);
            setOpenSnackbar({ message: 'Auto TopUp setup successfully!', error: false });
        } catch (err) {
            setOpenSnackbar({ message: 'Error on Auto TopUp setup. Please try again!', error: true });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSnackbarClose = () => {
        setOpenSnackbar(null);
    }

    return (
        <>
            <Snackbar open={openSnackbar} autoHideDuration={3000} onClose={handleSnackbarClose}>
                <Alert
                    onClose={handleSnackbarClose}
                    severity={openSnackbar?.error ? "error" : "success"}
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {openSnackbar?.message}
                </Alert>
            </Snackbar>
            <Papper disablePadding sx={{ minHeight: 'unset !important', width: '100%' }}>
                <Stack
                    direction={'row'}
                    alignItems={'center'}
                    gap={3}
                    justifyContent={'space-between'}
                    sx={{
                        p: 2,
                        borderBottom: 1,
                        borderColor: 'divider',
                    }}
                >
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
                            {getLoading ? (
                                <CircularProgress size={24} />
                            ) : (
                                <CachedIcon fontSize='small' />
                            )}
                        </Avatar>
                        <Typography variant='h5' fontWeight={600} fontSize={20}>
                            Top Up
                        </Typography>
                    </Stack>
                    <Stack direction={'row'} alignItems={'center'} gap={1.5}>
                        <Typography variant='body2' color={'text.secondary'}>
                            Current Status: <strong style={{ color: isEnabled ? 'green' : 'red' }}>{isEnabled ? "Enabled" : "Disabled"}</strong>
                        </Typography>
                        <LoadingButton
                            variant='contained'
                            sx={{ minWidth: 120 }}
                            color={isEnabled ? 'error' : 'success'}
                            loading={isLoading}
                            onClick={() => onSubmit({ auto_reload_enabled: !isEnabled })}
                        >
                            {isEnabled ? "Disable" : "Enable"}
                        </LoadingButton>
                    </Stack>
                </Stack>
                <Box sx={{ p: 3 }}>
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                        <Grid container spacing={2.5}>
                            <Grid item xs={12} xl={6}>
                                <Stack gap={0.5} width={'100%'}>
                                    <Typography variant='subtitle2' className={classes.label}>
                                        When your wallet dips below
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant='outlined'
                                        type='number'
                                        className={classes.input}
                                        disabled={isEnabled ? false : true}
                                        {...register('threshold', {
                                            required: 'This field is required!',
                                        })}
                                        error={Boolean(errors?.threshold)}
                                        helperText={errors?.threshold ? errors?.threshold.message : ''}
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start"><TollIcon fontSize='small' /></InputAdornment>,
                                            endAdornment: <InputAdornment position="end">Credits</InputAdornment>,
                                        }}
                                    />
                                </Stack>
                            </Grid>
                            <Grid item xs={12} xl={6}>
                                <Stack gap={0.5} width={'100%'}>
                                    <Typography variant='subtitle2' className={classes.label}>
                                        Auto Topup
                                        <Tooltip title={`Amount ${currency?.symbol}`} arrow>
                                            <InfoIcon fontSize="inherit" />
                                        </Tooltip>
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant='outlined'
                                        type='number'
                                        disabled={isEnabled ? false : true}
                                        className={classes.input}
                                        {...register('reload_amount', {
                                            required: 'This field is required!',
                                        })}
                                        error={Boolean(errors?.reload_amount)}
                                        helperText={errors?.reload_amount ? errors?.reload_amount.message : ''}
                                        InputProps={{
                                            startAdornment: <InputAdornment position={"start"}>
                                                {currencySymbol}
                                            </InputAdornment>,
                                            endAdornment: <InputAdornment position={"end"}>
                                                = {(watch('reload_amount') * currency?.rate)?.toLocaleString()} Credits
                                            </InputAdornment>,
                                        }}
                                    />
                                </Stack>
                            </Grid>

                            <Grid item xs={12}>
                                <Typography variant='body1' color={'text.secondary'}>
                                    1 {currency?.symbol} = {currency?.rate} Credits
                                </Typography>
                            </Grid>
                            <Grid item xs={12} container sx={{ gap: 1, flexWrap: 'wrap' }}>
                                {preDefinedButton?.map((item, i) => (
                                    <Button
                                        key={i}
                                        size='small'
                                        className={classes.chip}
                                        color='info'
                                        disabled={!isEnabled}
                                        onClick={() => {
                                            setValue('reload_amount', item.reload);
                                        }}
                                    >
                                        {item.label}
                                    </Button>
                                ))}
                            </Grid>
                            <Grid item xs={12}>
                                <LoadingButton
                                    type='submit'
                                    fullWidth
                                    variant='contained'
                                    color='success'
                                    size='large'
                                    startIcon={<CachedIcon fontSize='small' />}
                                    loading={isLoading}
                                    disabled={isEnabled ? false : true}
                                >
                                    Save Auto reload Settings
                                </LoadingButton>
                            </Grid>
                        </Grid>
                    </form>
                </Box>
            </Papper>
        </>
    )
}

export default AutoReload
