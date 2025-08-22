import React from 'react';
import { useForm } from 'react-hook-form';
import { Papper } from 'enl-components';
import {
    Stack,
    Typography,
    Avatar,
    Box,
    InputAdornment,
    Grid,
} from '@mui/material';
import TextField from '@mui/material/TextField';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import KeyOutlinedIcon from '@mui/icons-material/KeyOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import useStyles from '../Billing/billing-jss';
import chargeBeeIcon from '../../../assets/chargebee.png';
import { teamBillingApis } from '../../../api/endpoints/team-billing-apis';
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../redux/slices/teamIdSlice';

const ChargeBeeConfiguration = () => {
    const { classes } = useStyles();
    const [chargebeeConfig, setChargebeeConfig] = React.useState({});
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [loading, setLoading] = React.useState(false);

    const teamID = useSelector(slicedSelectedTeamId)

    const fetchChargeBeeConfig = async () => {
        setLoading(true);
        await teamBillingApis.getChargeBeeConfig(teamID).then((res) => {
            setChargebeeConfig(res.data)
            reset({
                api_key: res.data.api_key,
                site: res.data.site
            })
        }).finally(() => setLoading(false));
    }

    React.useEffect(() => {
        fetchChargeBeeConfig();
    }, [])

    const onSubmit = async (formValues) => {
        console.log('Charge bee', formValues);
        let payload = {
            "api_key": formValues?.api_key,
            "site": formValues?.site
        }
        await teamBillingApis.updateChargebeeConfig(teamID, payload).then((res) => {
            fetchChargeBeeConfig();
        })
    }

    return (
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
                    <Avatar
                        src={chargeBeeIcon}
                        sx={{
                            width: 44,
                            height: 44,
                        }}
                    />
                    <Typography variant='h5' fontWeight={600} fontSize={20}>
                        Chargebee Configuration
                    </Typography>
                </Stack>
            </Stack>
            <Box sx={{ p: 3 }}>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <Grid container spacing={2.5}>
                        <Grid item xs={12} lg={6}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Secret key
                                </Typography>
                                <TextField
                                    defaultValue={chargebeeConfig?.api_key}
                                    fullWidth
                                    variant='outlined'
                                    className={classes.input}
                                    {...register('api_key', {
                                        required: 'This field is required!',
                                    })}
                                    error={Boolean(errors?.api_key)}
                                    helperText={errors?.api_key ? errors?.api_key?.message : ''}
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start">
                                            <KeyOutlinedIcon fontSize='small' />
                                        </InputAdornment>,
                                    }}
                                />
                            </Stack>
                        </Grid>
                        <Grid item xs={12} lg={6}>
                            <Stack gap={0.5} width={'100%'}>
                                <Typography variant='subtitle2'>
                                    Site Address
                                </Typography>
                                <TextField
                                    defaultValue={chargebeeConfig?.site}
                                    className={classes.input}
                                    {...register('site', {
                                        required: 'This field is required!',
                                    })}
                                    error={Boolean(errors?.site)}
                                    helperText={errors?.site ? errors?.site?.message : ''}
                                    fullWidth
                                    variant='outlined'
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start">
                                            <LanguageOutlinedIcon fontSize='small' />
                                        </InputAdornment>,
                                    }}
                                />
                            </Stack>
                        </Grid>
                        <Grid item xs={12} container alignItems={'center'} gap={2}>
                            <LoadingButton
                                type='submit'
                                variant='contained'
                                color='success'
                                size='large'
                                style={{ marginTop: "10px" }}
                                loading={loading}
                            >
                                Save Configuration
                            </LoadingButton>
                            <Typography variant='body1' color={'text.secondary'} mb={0}>
                                *By saving your configuration, you will connect your Chargebee account to your reseller account And start reciving your payments from your clients.
                            </Typography>
                        </Grid>
                    </Grid>
                </form>
            </Box>
        </Papper>
    )
}

export default ChargeBeeConfiguration
