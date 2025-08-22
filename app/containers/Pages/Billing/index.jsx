/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Grid } from '@mui/material';
import { injectIntl } from 'react-intl';
import Wallet from './components/Wallet';
import CurrentPlan from './components/CurrentPlan';
import Products from './components/Products';
import AddCredit from './components/AddCredit';
import AutoReload from './components/AutoReload';

function Billing(props) {
    const { intl } = props;
    const title = brand.name + ' - Billing';
    const description = brand.desc;
    const [openAddCredit, setOpenAddCredit] = useState(false);
    const [currentPlan, setCurrentPlan] = useState(null);
    const [refeatchTrigger, setRefetchTrigger] = useState(0);

    return (
        <div>
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="twitter:title" content={title} />
                <meta property="twitter:description" content={description} />
            </Helmet>
            <Grid container spacing={3}>
                <Grid item xs={12} container sx={{ flexDirection: 'column' }} gap={3} lg={6}>
                    <Wallet
                        handleOpenAddForm={() => setOpenAddCredit(true)}
                        refeatchTrigger={refeatchTrigger}
                    />
                    <AddCredit
                        open={openAddCredit}
                        handleClose={() => setOpenAddCredit(false)}
                        details={currentPlan}
                        refetchWallet={() => setRefetchTrigger(prev => prev + 1)}
                    />
                    <AutoReload currentPlan={currentPlan} />
                </Grid>
                <Grid item xs={12} container sx={{ flexDirection: 'column' }} gap={3} lg={6}>
                    <CurrentPlan
                        details={currentPlan}
                        setDetails={setCurrentPlan}
                    />
                    <Products currentPlan={currentPlan} />
                </Grid>
            </Grid>
        </div>
    );
}

Billing.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(Billing);