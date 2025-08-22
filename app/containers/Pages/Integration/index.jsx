/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import { Stack, Typography, Button, Box, Grid } from '@mui/material';
import TextField from '@mui/material/TextField';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import AddIcon from '@mui/icons-material/Add';

const Integration = (props) => {
    const { intl } = props;
    const title = brand.name + ' - Integration';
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
            <Stack gap={3}>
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
                            <Typography variant='h5' fontWeight={600} fontSize={20}>
                                API Key
                            </Typography>
                            <InfoOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                        </Stack>
                    </Stack>
                    <Stack padding={2} gap={2}>
                        <Stack direction={'row'} alignItems={'center'}>
                            <Box mr={'auto'}>
                                <Typography variant="h6">Test API</Typography>
                                <Typography variant="caption" color={'text.secondary'}>The Pro Bundle</Typography>
                            </Box>
                            <Button
                                variant='outlined'
                                color='error'
                                startIcon={<DeleteOutlineOutlinedIcon />}
                            >
                                Delete
                            </Button>
                        </Stack>
                    </Stack>
                </Papper>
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
                            <Typography variant='h5' fontWeight={600} fontSize={20}>
                                Create API Key
                            </Typography>
                        </Stack>
                    </Stack>
                    <Stack padding={2} gap={2}>
                        <Grid container spacing={2.5}>
                            <Grid item xs={12}>
                                <Stack gap={0.5} width={'100%'}>
                                    <Typography variant='subtitle2' sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                        Name
                                        <InfoOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant='outlined'
                                    />
                                </Stack>
                            </Grid>

                            <Grid item xs={12}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    fullWidth
                                    startIcon={<AddIcon />}
                                >
                                    Create
                                </Button>
                            </Grid>
                        </Grid>
                    </Stack>
                </Papper>
            </Stack>
        </div>
    )
}

Integration.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(Integration);
