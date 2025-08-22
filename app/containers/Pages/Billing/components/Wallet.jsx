import React, { useState, useEffect } from 'react';
import { teamBillingApis } from '../../../../api/endpoints/team-billing-apis';
import { useNavigate } from 'react-router-dom';
import { Papper } from 'enl-components';
import { useSelector } from 'react-redux';
import {
    Stack,
    Typography,
    Avatar,
    Box,
    Button,
    CircularProgress,
    Skeleton,
} from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import HistoryIcon from '@mui/icons-material/History';
import AddIcon from '@mui/icons-material/Add';
import { slicedSelectedTeamId } from '../../../../redux/slices/teamIdSlice';

const Wallet = ({ handleOpenAddForm, refeatchTrigger }) => {
    const navigate = useNavigate();
    const teamId = useSelector(slicedSelectedTeamId);
    const [loading, setLoading] = useState(false);
    const [credits, setCredits] = useState(0);

    const fetchWallet = async () => {
        setLoading(true);
        try {
            const response = await teamBillingApis.getWallet(teamId);
            setCredits(response?.data?.credits);
        } catch (err) {
            console.error('Wallet:', { err });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchWallet();
    }, [teamId, refeatchTrigger]);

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
                    <Avatar sx={{
                        backgroundColor: 'background.default',
                        width: 44,
                        height: 44,
                        color: 'primary.main'
                    }}>
                        {loading ? (
                            <CircularProgress size={24} />
                        ) : (
                            <AccountBalanceWalletIcon fontSize='small' />
                        )}
                    </Avatar>
                    <Typography variant='h5' fontWeight={600} fontSize={20}>
                        Wallet
                    </Typography>
                </Stack>

                <Stack gap={1.5} direction={'row'}>
                    <Button
                        startIcon={<HistoryIcon fontSize='small' />}
                        onClick={() => navigate('/app/team/billing/transactions_history')}
                    >
                        Transactions History
                    </Button>
                    <Button
                        startIcon={<HistoryIcon fontSize='small' />}
                        onClick={() => navigate('/app/team/billing/credit_history')}
                    >
                        Credit History
                    </Button>
                </Stack>
            </Stack>
            <Box sx={{ p: 3 }}>
                <Stack sx={{ textAlign: 'center', alignItems: 'center', justifyContent: 'center', py: 3 }} gap={2}>
                    <Box>
                        {loading ? (
                            <Skeleton variant="rounded" width={120} height={42} />
                        ) : (
                            <Typography variant="h4" fontWeight={700}>
                                {credits?.toLocaleString() || '0.00'}
                            </Typography>
                        )}
                        <Typography variant="body2" color={'text.secondary'}>
                            Credits available
                        </Typography>
                    </Box>
                    <Button
                        onClick={handleOpenAddForm}
                        startIcon={<AddIcon fontSize='small' />}
                    >
                        Add Credit
                    </Button>
                </Stack>
            </Box>
        </Papper>
    )
}

export default Wallet
