/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import { Grid, Typography, Card, Stack } from '@mui/material';
import Button from '@mui/material/Button';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Avatar from '@mui/material/Avatar';
import { Add } from '@mui/icons-material';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Slider from '@mui/material/Slider';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';

const ResellerNotifications = (props) => {
    const { intl } = props;
    const title = brand.name + ' - Reseller Notifications';
    const description = brand.desc;
    return (
        <div>
            <Helmet>
                <title>{title}</title>
                <meta name='description' content={description} />
                <meta property='og:title' content={title} />
                <meta property='og:description' content={description} />
                <meta property='twitter:title' content={title} />
                <meta property='twitter:description' content={description} />
            </Helmet>
            <Papper sx={{ minHeight: 'unset !important', width: '100%', mb: 3 }}>
                <Grid container spacing={3}>
                    <Grid item xs={12} lg={4}>
                        <Typography variant="h6" mb={1}>Email Notifications</Typography>
                        <Typography variant="body1" color={'text.secondary'}>
                            Manage email notification to your resellers for call transcripts and usage alerts.
                        </Typography>
                    </Grid>
                    <Grid item xs={12} lg={8}>
                        <Card elevation={0} sx={{
                            p: 2.5,
                            border: 1,
                            borderColor: 'divider',
                            bgcolor: 'background.default',
                            mb: 2,
                        }}>
                            <Typography variant="h6" mb={3}>Resellers</Typography>
                            <FormGroup>
                                <FormControlLabel control={<Checkbox defaultChecked />} label="brandon@email.com (Brandon Bartlett)" />
                                <FormControlLabel control={<Checkbox />} label="anthonywebsol@email.com" />
                            </FormGroup>
                        </Card>
                        <Button startIcon={<Add />} variant="contained" color='success'>
                            Add Email
                        </Button>
                    </Grid>
                </Grid>
            </Papper>

            <Papper sx={{ minHeight: 'unset !important', width: '100%' }}>
                <Stack
                    direction={'row'}
                    alignItems={'center'}
                    gap={1}
                    mb={3}
                >
                    <Avatar sx={{
                        backgroundColor: 'background.default',
                        width: 44,
                        height: 44,
                        color: 'text.primary'
                    }}>
                        <WarningAmberRoundedIcon fontSize='small' />
                    </Avatar>
                    <Typography variant='h5' fontWeight={600} fontSize={20}>
                        Usage Alerts
                    </Typography>
                </Stack>
                <Stack gap={3}>
                    <Alert severity="error">
                        <AlertTitle>Free Minutes</AlertTitle>
                        You have free minutes every month. set the slider to choose when you to recieve email alerts after you free minutes are consumed.
                    </Alert>

                    <Stack gap={0.5}>
                        <Typography variant='subtitle1'>Alert me other consuming: 100 minutes</Typography>
                        <Slider defaultValue={30} aria-label="consuming" valueLabelDisplay="auto" />
                        <Stack direction={'row'} alignItems={'flex-end'} justifyContent={'space-between'}>
                            <Typography variant='body2' color={'text.secondary'}>100 Minutes</Typography>
                            <Typography variant='body2' color={'text.secondary'}>999+ minutes</Typography>
                        </Stack>
                    </Stack>
                    <Typography variant='body1' color={'text.secondary'}>
                        You will receive an email alert when your usage exceeds 100 minutes every month.
                    </Typography>
                    <Button variant='contained' startIcon={<SaveOutlinedIcon />} size='large'>
                        Save
                    </Button>
                </Stack>
            </Papper>
        </div>
    )
}

ResellerNotifications.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(ResellerNotifications);
