/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { plansApis } from '../../../../../api/endpoints/plans-apis';
import { useForm } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputAdornment from '@mui/material/InputAdornment';
import LoadingButton from '@mui/lab/LoadingButton';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CloseIcon from '@mui/icons-material/Close';
import useStyles from '../comps-jss';
import TollIcon from '@mui/icons-material/Toll';
import { inputFieldCurrencySymbol } from '../../../../../components/common/currencyFormatter';

const pricingDetails = [
    { name: "phone_numbers_allowed", label: "# of Phone Number Allowed" },
    { name: "agents_allowed", label: "# of Agents Allowed" },
    { name: "credits_per_standard_minute", label: "Credits per Standard Minute (to deduct)" },
    { name: "credits_per_premium_minute", label: "Credits per Premium Minute (to deduct)" },
    { name: "credits_per_text", label: "Credits per Text message (to deduct)" },
    { name: "credits_per_email", label: "Credits per Email sent (to deduct)" },
    { name: "included_reseller_client_accounts", label: "Included Reseller Client Accounts" },
    { name: "overage_price_per_standard_minute", label: "Price per extra Standard Minute (to deduct)" },
    { name: "overage_price_per_premium_minute", label: "Price per extra Premium Minute (to deduct)" },
    { name: "overage_price_per_text", label: "Price per extra Text (to deduct)" },
    { name: "overage_price_per_email", label: "Price per extra Email (to deduct)" },
];

const ResellerPlansForm = (props) => {
    const { open, handleClose, onSuccess } = props;
    const { classes } = useStyles();
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            currency: 'USD',
        },
        ...(open?.edit ? {
            defaultValues: open?.row
        } : {})
    });
    const [loading, setLoading] = useState(false);
    const currentCurrency = watch('currency');

    const { isAdornmentLeft, currencySymbol } = useMemo(() => {
        return inputFieldCurrencySymbol(currentCurrency);
    }, [currentCurrency]);

    const closeAndRest = () => {
        handleClose();
        reset();
    }

    const onSubmit = async (values) => {
        setLoading(true);
        try {
            if (open?.edit) {
                const { id, ...rest } = values
                await plansApis.updateResellerPlan(id, { ...rest, reseller_id: 1 });
            } else {
                await plansApis.createResellerPlan({ ...values, reseller_id: 1 });
            }
            onSuccess();
            closeAndRest();
        } catch (err) {
            console.error('Submit Plan:', { err });
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog
            open={Boolean(open)}
            onClose={closeAndRest}
            fullWidth
            PaperProps={{
                sx: { maxWidth: 720 }
            }}
        >
            <DialogTitle>
                <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                    {open?.edit ? 'Update Plan' : 'Create New Plan'}
                    <IconButton onClick={closeAndRest}>
                        <CloseIcon />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <Grid container rowSpacing={2.5} columnSpacing={1.5} className={classes.formWrapper}>
                        <Grid item xs={6}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Plan Name
                                </Typography>
                                <TextField
                                    fullWidth
                                    variant='outlined'
                                    {...register('plan_name', { required: 'Plan name is required!' })}
                                    error={Boolean(errors?.plan_name)}
                                    helperText={errors?.plan_name ? errors?.plan_name?.message : ''}
                                />
                            </Stack>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Currency
                                </Typography>
                                <FormControl error={Boolean(errors?.currency)}>
                                    <Select
                                        defaultValue={open?.row?.currency ? open?.row?.currency : 'USD'}
                                        {...register('currency', { required: 'This field is required!' })}
                                    >
                                        <MenuItem value={'USD'}>USD</MenuItem>
                                        <MenuItem value={'EURO'}>EURO</MenuItem>
                                        <MenuItem value={'POUNDS'}>POUNDS</MenuItem>
                                        <MenuItem value={'AED'}>AED</MenuItem>
                                        <MenuItem value={'DINAR'}>DINAR</MenuItem>
                                    </Select>
                                    {errors?.currency ? (
                                        <FormHelperText>
                                            {errors?.currency?.message}
                                        </FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Stack>
                        </Grid>
                        <Grid item xs={6}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Conversion Rate (Currency to Credit)
                                </Typography>
                                <TextField
                                    fullWidth
                                    variant='outlined'
                                    type='number'
                                    className={classes.input}
                                    {...register('conversion_rate', { required: 'This field is required!' })}
                                    error={Boolean(errors?.conversion_rate)}
                                    helperText={errors?.conversion_rate?.message || ''}
                                />
                            </Stack>
                        </Grid>
                        <Grid item xs={6}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Base Price (Optional)
                                </Typography>
                                <TextField
                                    fullWidth
                                    variant='outlined'
                                    type='number'
                                    className={classes.input}
                                    {...register('base_fee')}
                                    InputProps={{
                                        [isAdornmentLeft ? 'startAdornment' : 'endAdornment']: <InputAdornment position={isAdornmentLeft ? "start" : "end"}>
                                            {currencySymbol}
                                        </InputAdornment>,
                                    }}
                                />
                            </Stack>
                        </Grid>
                        <Grid item xs={6}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Credits Included
                                </Typography>
                                <TextField
                                    fullWidth
                                    variant='outlined'
                                    type='number'
                                    className={classes.input}
                                    {...register('credits_included', {
                                        required: 'This field is required!',
                                    })}
                                    error={Boolean(errors?.credits_included)}
                                    helperText={errors?.credits_included ? errors?.credits_included.message : ''}
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start">
                                            <TollIcon />
                                        </InputAdornment>,
                                    }}
                                />
                            </Stack>
                        </Grid>
                        {pricingDetails?.map((item, i) => (
                            <Grid key={i} item xs={6}>
                                <Stack gap={0.5} width={'100%'}>
                                    <Typography variant='subtitle2'>
                                        {item?.label}
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant='outlined'
                                        type='number'
                                        className={classes.input}
                                        {...register(item?.name, {
                                            required: 'This field is required!'
                                        })}
                                        error={Boolean(errors[item?.name])}
                                        helperText={errors[item?.name] ? errors[item?.name]?.message : ''}
                                        InputProps={{
                                            ...(['phone_numbers_allowed', 'agents_allowed', 'included_reseller_client_accounts'].includes(item?.name) ?
                                                {}
                                                : [
                                                    'overage_price_per_standard_minute',
                                                    'overage_price_per_premium_minute',
                                                    'overage_price_per_text',
                                                    'overage_price_per_email',
                                                ].includes(item?.name)
                                                    ? {
                                                        [isAdornmentLeft ? 'startAdornment' : 'endAdornment']: <InputAdornment position={isAdornmentLeft ? "start" : "end"}>
                                                            {currencySymbol}
                                                        </InputAdornment>,
                                                    } : {
                                                        startAdornment:
                                                            <InputAdornment position="start">
                                                                <TollIcon />
                                                            </InputAdornment>
                                                    }),
                                        }}
                                    />
                                </Stack>
                            </Grid>
                        ))}

                        <Grid item xs={12}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Billing Period
                                </Typography>
                                <FormControl error={Boolean(errors?.billing_period)}>
                                    <Select
                                        defaultValue={open?.row?.billing_period ? open?.row?.billing_period : ''}
                                        {...register('billing_period', { required: 'This field is required!' })}
                                    >
                                        <MenuItem value={''}>None</MenuItem>
                                        <MenuItem value={'ONE_MONTH'}>1 Month</MenuItem>
                                        <MenuItem value={'THREE_MONTHS'}>3 Months</MenuItem>
                                        <MenuItem value={'SIX_MONTHS'}>6 Months</MenuItem>
                                        <MenuItem value={'TWELVE_MONTHS'}>12 Months</MenuItem>
                                    </Select>
                                    {errors?.billing_period ? (
                                        <FormHelperText>
                                            {errors?.billing_period?.message}
                                        </FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Stack>
                        </Grid>
                        <Grid item xs={12}>
                            <LoadingButton
                                variant="contained"
                                size="large"
                                sx={{ mt: 2 }}
                                type='submit'
                                fullWidth
                                loading={loading}
                            >
                                {open?.edit ? 'Save Plan' : 'Create Plan'}
                            </LoadingButton>
                        </Grid>
                    </Grid>
                </form>
            </DialogContent>
        </Dialog >
    )
}

ResellerPlansForm.propTypes = {
    open: PropTypes.bool.isRequired || PropTypes.string.isRequired,
    handleClose: PropTypes.func.isRequired,
    onSuccess: PropTypes.func.isRequired,
};

export default ResellerPlansForm;