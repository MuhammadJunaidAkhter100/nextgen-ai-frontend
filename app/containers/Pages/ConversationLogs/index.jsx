/* eslint-disable */
import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import { Stack, Typography, Button, Grid } from '@mui/material';
import BlockIcon from '@mui/icons-material/Block';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import StarRateIcon from '@mui/icons-material/StarRate';
import Transcript from './comps/Transcript';
import Info from './comps/Info';
import ExtractedVariables from './comps/ExtractedVariables';
import CallRecordings from './comps/CallRecordings';

const ConversationLogs = (props) => {
    const { intl } = props;
    const title = brand.name + ' - Conversation Logs';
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
            <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'} gap={3} sx={{ mt: 2, mb: 4, width: '100%' }}>
                <Typography variant="h5">Olivia Rhye</Typography>
                <Stack direction={'row'} alignItems={'center'} gap={1.5}>
                    <Button variant="outlined" color='error' startIcon={<BlockIcon />}>
                        Block Number
                    </Button>
                    <Button variant="outlined" color='error' startIcon={<DeleteIcon />}>
                        Delete
                    </Button>
                    <Button variant="outlined" startIcon={<AddIcon />}>
                        Contact
                    </Button>
                    <Button variant="contained" startIcon={<StarRateIcon />}>
                        Add to favourite
                    </Button>
                </Stack>
            </Stack>
            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Transcript />
                </Grid>
                <Grid item xs={12} md={4}>
                    <Info />
                </Grid>
                <Grid item xs={12} md={8}>
                    <CallRecordings />
                </Grid>
                <Grid item xs={12} md={4}>
                    <ExtractedVariables />
                </Grid>
            </Grid>
        </div>
    )
}

ConversationLogs.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(ConversationLogs);
