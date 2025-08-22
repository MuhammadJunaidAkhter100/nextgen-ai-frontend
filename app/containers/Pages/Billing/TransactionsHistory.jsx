/* eslint-disable */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { teamBillingApis } from '../../../api/endpoints/team-billing-apis';
import { useSelector } from 'react-redux';
import { injectIntl } from 'react-intl';
import brand from 'enl-api/dummy/brand';
import { Helmet } from 'react-helmet';
import { Box, Grid } from '@mui/material';
import { Papper } from 'enl-components';
import { slicedSelectedTeamId } from '../../../redux/slices/teamIdSlice';
import {
    Stack,
    Typography,
    Avatar,
    Button
} from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import AddIcon from '@mui/icons-material/Add';
import ReceiptIcon from '@mui/icons-material/Receipt';
import moment from 'moment';
import DataGrid from '../../../components/common/DataGrid';

const TransactionsHistory = (props) => {
    const { intl } = props;
    const title = brand.name + ' - Transactions History';
    const description = brand.desc;
    const teamId = useSelector(slicedSelectedTeamId);
    const [rows, setRows] = useState([]);
    const [total, setTotal] = useState(0);
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await teamBillingApis.getTransactionsHistory(teamId, {
                page: paginationModel?.page + 1,
                size: paginationModel?.pageSize
            });
            setRows(res?.data?.items);
            setTotal(res?.data?.total);
        } catch (err) {
            console.error('Transactions History:', { err });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [paginationModel]);

    const columns = [
        {
            field: 'id',
            headerName: '#',
            width: 82,
            minWidth: 82,
            align: 'center',
            headerAlign: 'center',
            resizable: false,
        },
        {
            field: 'team_id',
            headerName: 'Team ID',
            width: 100,
            minWidth: 100,
            align: 'center',
            headerAlign: 'center',
            resizable: false,
        },
        {
            field: 'amount',
            headerName: 'Amount',
            width: 220,
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 220,
        },
        {
            field: 'transaction_date',
            headerName: 'Transaction Date',
            width: 220,
            renderCell: (params) => (
                <Stack justifyContent={'center'} height={'100%'}>
                    <Typography variant='body2'>{moment(params?.value).format('MMM DD, YYYY')}</Typography>
                    <Typography variant='caption' color={'text.secondary'}>{moment(params?.value).format('hh:mm A')}</Typography>
                </Stack>
            )
        },
        {
            field: 'description',
            headerName: 'Description',
            width: 220,
            flex: 1,
        },
    ];

    const CustomNoRowsOverlay = () => (
        <Stack alignItems={'center'} justifyContent={'center'} gap={3} paddingBlock={4} height={'100%'}>
            <ReceiptIcon sx={{ color: 'primary.main', fontSize: 72 }} />
            <Typography fontSize={20}>
                No Transactions history
            </Typography>
        </Stack>
    );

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
                <Grid item xs={12}>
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
                                    <HistoryIcon fontSize='small' />
                                </Avatar>
                                <Typography variant='h5' fontWeight={600} fontSize={20}>
                                    Transactions history
                                </Typography>
                            </Stack>
                            <Button
                                size='small'
                                variant='contained'
                                startIcon={<AddIcon />}
                            >
                                EXPORT CSV
                            </Button>
                        </Stack>
                        <Stack sx={{ p: 2 }} gap={3}>
                            <Box sx={{ height: 'calc(100vh - 240px)' }}>
                                <DataGrid
                                    rows={rows}
                                    columns={columns}
                                    loading={loading}
                                    paginationModel={paginationModel}
                                    onPaginationModelChange={setPaginationModel}
                                    rowCount={total}
                                    slots={{
                                        noRowsOverlay: CustomNoRowsOverlay,
                                    }}
                                />
                            </Box>
                        </Stack>
                    </Papper>
                </Grid>
            </Grid>
        </div>
    )
}


TransactionsHistory.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(TransactionsHistory);
