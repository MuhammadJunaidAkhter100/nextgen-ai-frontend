/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import { plansApis } from '../../../../api/endpoints/plans-apis';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import { Stack, Typography, Avatar, Button } from '@mui/material';
import { Divider } from '@mui/material';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import moment from 'moment';
import { SearchInput } from '../../../../components/common';
import AddCardIcon from '@mui/icons-material/AddCard';
import RefreshIcon from '@mui/icons-material/Refresh';
import DataTable from '../DataTable';
import MasterPlansForm from '../components/forms/MasterPlansForm';
import PlansFilters from '../filters/PlansFilters';
import DeletePopup from '../components/DeletePopup';
import { formatCurrency } from '../../../../components/common/currencyFormatter';

const PlansManagement = (props) => {
    const { intl } = props;
    const title = brand.name + ' - Manage Master Plans';
    const description = brand.desc;
    const [plans, setPlans] = useState([]);
    const [total, setTotal] = useState(0);
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
    const [openForm, setOpenForm] = useState(false);
    const [refetchTrigger, setRefetchTrigger] = useState(0);
    const [filters, setFilters] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setdeleteLoading] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const fetchplans = async () => {
        setLoading(true);
        try {
            const res = await plansApis.getMasterPlans({
                page: paginationModel?.page + 1,
                size: paginationModel?.pageSize
            });
            setPlans(res?.data?.items);
            setTotal(res?.data?.total);
        } catch (err) {
            console.error('Master Plans:', { err });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchplans();
    }, [filters, refetchTrigger, paginationModel]);

    const columns = [
        {
            field: 'id',
            headerName: 'Plan ID',
            width: 82,
            minWidth: 82,
            align: 'center',
            headerAlign: 'center',
            resizable: false,
        },
        {
            field: 'plan_name',
            headerName: 'Plan Name',
            flex: 1,
            minWidth: 180,
        },
        // {
        //     field: 'features',
        //     headerName: 'Plan Features',
        //     minWidth: 200,
        //     flex: 1,
        //     renderCell: (params) => (
        //         <Stack direction={'row'} alignItems={'center'} gap={1} sx={{
        //             height: '100%',
        //         }}>
        //             {params.value?.map((item, i) => (
        //                 <Chip
        //                     key={i}
        //                     label={item}
        //                     size={'small'}
        //                     sx={{
        //                         borderRadius: 0.5,
        //                         bgcolor: theme => alpha(theme.palette.primary.main, 0.1),
        //                         color: 'primary.main'
        //                     }}
        //                 />
        //             ))}
        //         </Stack>
        //     )
        // },
        // {
        //     field: 'status',
        //     headerName: 'Status',
        //     minWidth: 120,
        //     flex: 1,
        //     renderCell: (params) => (
        //         <Chip
        //             label={params?.value}
        //             size={'small'}
        //             sx={{
        //                 bgcolor: theme => alpha(params?.value == 'Inactive' ? theme.palette.error.main : params?.value == 'Pending' ? theme.palette.warning.main : theme.palette.success.main, 0.15),
        //                 color: params?.value == 'Inactive' ? 'error.main' : params?.value == 'Pending' ? 'warning.main' : 'success.main'
        //             }}
        //         />
        //     )
        // },
        {
            field: 'base_fee',
            headerName: 'Base Price',
            flex: 1,
            minWidth: 120,
            renderCell: params => formatCurrency(params?.value, params?.row?.currency),
        },
        {
            field: 'credits_included',
            headerName: 'Credits Included',
            flex: 1,
            minWidth: 180,
            renderCell: params => params?.value?.toLocaleString(),
        },
        {
            field: 'phone_numbers_allowed',
            headerName: 'Phone Numbers Allowed',
            flex: 1,
            minWidth: 220,
            renderCell: params => params?.value?.toLocaleString(),
        },
        {
            field: 'overage_price_per_phone_number',
            headerName: 'Extra Phone Number Cost',
            flex: 1,
            minWidth: 220,
            renderCell: params => formatCurrency(params?.value, params?.row?.currency),
        },
        {
            field: 'agents_allowed',
            headerName: 'Agents Allowed',
            flex: 1,
            minWidth: 160,
            renderCell: params => params?.value?.toLocaleString(),
        },
        {
            field: 'overage_price_per_agent',
            headerName: 'Extra Agent Cost',
            flex: 1,
            minWidth: 160,
            renderCell: params => formatCurrency(params?.value, params?.row?.currency),
        },
        {
            field: 'credits_per_standard_minute',
            headerName: 'Standard Minute Charges',
            flex: 1,
            minWidth: 220,
            renderCell: (params) => (<>
                {params?.value?.toLocaleString() || 0} Credit{params?.value > 1 ? 's' : ''}
            </>)
        },
        {
            field: 'credits_per_premium_minute',
            headerName: 'Premium Minute Charges',
            flex: 1,
            minWidth: 220,
            renderCell: (params) => (<>
                {params?.value?.toLocaleString() || 0} Credit{params?.value > 1 ? 's' : ''}
            </>)
        },
        {
            field: 'credits_per_text',
            headerName: 'Per Text Message Charges',
            flex: 1,
            minWidth: 220,
            renderCell: (params) => (<>
                {params?.value?.toLocaleString() || 0} Credit{params?.value > 1 ? 's' : ''}
            </>)
        },
        {
            field: 'credits_per_email',
            headerName: 'Per Email Charges',
            flex: 1,
            minWidth: 180,
            renderCell: (params) => (<>
                {params?.value?.toLocaleString() || 0} Credit{params?.value > 1 ? 's' : ''}
            </>)
        },
        {
            field: 'currency',
            headerName: 'currency',
            flex: 1,
            minWidth: 140,
            renderCell: (params) => params?.value || 'N/A'
        },
        {
            field: 'conversion_rate',
            headerName: 'Conversion Rate',
            flex: 1,
            minWidth: 200,
            renderCell: params => params?.value ? `${formatCurrency(1, params?.row?.currency)} = ${params?.value} Credit${params?.value > 1 ? 's' : ''}` : 'N/A',
        },
        {
            field: 'billing_period',
            headerName: 'Billing Period',
            flex: 1,
            minWidth: 160,
            renderCell: (params) => {
                const period = {
                    ONE_MONTH: "1 Month",
                    THREE_MONTHS: "3 Months",
                    SIX_MONTHS: "6 Months",
                    TWELVE_MONTHS: "1 Year",
                }
                return (<>
                    {period[params?.value] ? period[params?.value] : 'None'}
                </>)
            }
        },
        {
            field: 'created_at',
            headerName: 'Created At',
            flex: 1,
            minWidth: 120,
            renderCell: (params) => (
                <Stack justifyContent={'center'} height={'100%'}>
                    <Typography variant='body2'>{moment(params?.value).format('MMM DD, YYYY')}</Typography>
                    <Typography variant='caption' color={'text.secondary'}>{moment(params?.value).format('hh:mm A')}</Typography>
                </Stack>
            )
        },
        {
            field: 'updated_at',
            headerName: 'Last Updated',
            flex: 1,
            minWidth: 120,
            renderCell: (params) => (
                <Stack justifyContent={'center'} height={'100%'}>
                    <Typography variant='body2'>{moment(params?.value).format('MMM DD, YYYY')}</Typography>
                    <Typography variant='caption' color={'text.secondary'}>{moment(params?.value).format('hh:mm A')}</Typography>
                </Stack>
            )
        },
    ];

    const handleDelete = async (id) => {
        if (!id) return;
        setdeleteLoading(true);
        try {
            await plansApis.deleteMasterPlan(id);
            setDeleteTarget(null);
            fetchplans();
        } catch (err) {
            console.error('Delete Master Plan:', { err });
        } finally {
            setdeleteLoading(false);
        }
    }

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

            <Papper disablePadding sx={{ display: 'flex', flexDirection: 'column' }}>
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
                            <CreditCardIcon fontSize='small' />
                        </Avatar>
                        <Typography variant='h5' fontWeight={600} fontSize={20}>
                            Manage Master Plans
                        </Typography>
                    </Stack>

                    <Stack
                        direction={'row'}
                        alignItems={'center'}
                        gap={1}
                    >
                        <SearchInput placeholder={'Search name'} />
                        <PlansFilters filters={filters} setFilters={setFilters} />
                        <Divider orientation="vertical" sx={{ minHeight: 32, mx: 1 }} />
                        <Button
                            variant='outlined'
                            startIcon={<RefreshIcon />}
                            onClick={() => setRefetchTrigger(prev => prev + 1)}
                            disabled={loading}
                        >
                            Refresh
                        </Button>
                        <Button
                            variant='contained'
                            startIcon={<AddCardIcon />}
                            onClick={() => setOpenForm(true)}
                        >
                            Add new Plan
                        </Button>
                    </Stack>
                </Stack>

                {/* Table */}
                <DataTable
                    rows={plans}
                    columns={columns}
                    loading={loading}
                    onDelete={setDeleteTarget}
                    onEdit={(row) => setOpenForm({ edit: true, row: row })}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    rowCount={total}
                />
            </Papper>
            {openForm ? (
                <MasterPlansForm
                    open={openForm}
                    handleClose={() => setOpenForm(false)}
                    onSuccess={fetchplans}
                />
            ) : null}

            <DeletePopup
                open={deleteTarget}
                handleClose={() => setDeleteTarget(null)}
                onDelete={() => handleDelete(deleteTarget?.id)}
                loading={deleteLoading}
            />
        </div>
    )
}

PlansManagement.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(PlansManagement);
