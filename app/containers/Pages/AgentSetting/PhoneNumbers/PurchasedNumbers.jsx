import React from 'react';
import { useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';

import TableRow from '@mui/material/TableRow';
import { Stack, Typography, Button, Box, Grid, TextField } from '@mui/material';
import { ErrorCloseAvatar, SuccessCheckAvatar } from '../../../../components/CheckBoxes/index';
import { SelectBox, SearchInput } from '../../../../components/common';
import Papper from '../../../../components/PagePapper/Papper'
import MaskeIcon from '../../../Pages/AgentSetting/assets/MaskedIcon.png'
const PurchasedNumbers = () => {
    const numbers = [
        { number: '+1 325 283 1577', country: 'us', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'us', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'gb', smsCapable: "no" },
        { number: '+1 325 283 1577', country: 'ee', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'br', smsCapable: "no" },
        { number: '+1 325 283 1577', country: 'aq', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'br', smsCapable: "no" },
    ];
    const [callType, setCallType] = useState('internal')
    const [filters, setFilters] = React.useState({ search: '', type: '' });

    const buttonStyles = (type) => ({
        maxWidth: 100,
        borderRadius: "8px",
        height: "32px",
        backgroundColor: callType === type ? "#F3FAFF" : "transparent",
        color: callType === type ? "info" : "",
    });
    return (
        <>
            <Papper  sx={{ minHeight: 'unset !important', mt: 2, maxWidth:260 }}>
                <Stack sx={{p:1.5}}>
                <Typography component="h2" fontWeight={400} sx={{ mb: 1.5 }}>
                    Type
                </Typography>
                        <Box
                            sx={{
                                border: "1px solid #D0D5DD",
                                borderRadius: "8px",
                                p: 0.2,
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 1,
                                maxWidth:172,
                                backgroundColor: "#F9FAFB"
                            }}
                        >
                            {['internal', 'twilio'].map((type) => (
                                <Button
                                    key={type}
                                    size="small"
                                    color="info"
                                    variant={callType === type ? 'outlined' : 'text'}
                                    fullWidth
                                    onClick={() => setCallType(type)}
                                    sx={buttonStyles(type)}
                                >
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </Button>
                            ))}
                        </Box>
                </Stack>
            
            </Papper>
            <Papper disablePadding sx={{ minHeight: 'unset !important', mt: 2 }}>

                <Stack
                    direction={'row'}
                    alignItems={'center'}
                    gap={3}
                    justifyContent={'space-between'}
                    sx={{
                        p: 3,
                        borderBottom: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Box>
                        <Typography variant='h5' fontWeight={600} fontSize={20}>
                            Purchased Phone Numbers
                        </Typography>
                        <Typography variant="body" fontWeight={400} fontSize={16} sx={{ color: "#667085" }}>
                            Select and customer support and purchase phone numbers for AI-powered automated calling services, including feed generation
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        size='large'

                        sx={{
                            borderRadius: "42px",
                            backgroundColor: "#9C27B0",
                            color: "#FFFFFF",
                            fontWeight: 400,
                            maxWidth: 246,
                            fontSize: "16px",
                            maxHeight: "42px"
                        }}
                        fullWidth
                    >
                        <img src={MaskeIcon} style={{ width: "25px", height: "24px", marginRight: "6px" }} />   PURCHASED NUMBER 4
                    </Button>

                </Stack>

                <Stack
                    direction="row"
                    alignItems="center"
                    gap={3}
                    justifyContent="space-between"
                    sx={{
                        p: 3,
                        borderBottom: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Button color="info" variant="outlined" >
                        Verify Existing Number
                    </Button>

                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
                        <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-start">
                            <Typography variant="body2" color="text.secondary" sx={{ minWidth: 60 }}>
                                Filter by
                            </Typography>

                            <SearchInput
                                onChange={(e) =>
                                    setFilters((prev) => ({ ...prev, search: e.target.value }))
                                }
                                value={filters?.search}
                                placeholder="Search"
                                size="small"
                                sx={{ maxWidth: 220, backgroundColor: "#FFFFFF", border: "1px solid #D4D4D4" }}
                            />

                            <SelectBox
                                onChange={(e) =>
                                    setFilters((prev) => ({ ...prev, type: e.target.value }))
                                }
                                value={filters.type}
                                options={[
                                    { value: 'United States', label: 'United States', code: 'us' },
                                    { value: 'United Kingdom', label: 'United Kingdom', code: 'gb' },
                                    { value: 'United Arab Emirates', label: 'United Arab Emirates', code: 'ae' },
                                ]}
                                placeholder="Select Country"
                                size="small"
                                sx={{ maxWidth: 220 }}
                            />

                            <TextField
                                placeholder="Area code"
                                size="small"
                                sx={{ maxWidth: 220 }}
                            />
                        </Stack>
                        <Button
                            variant='contained'
                            size='small'
                            fullWidth
                            sx={{ maxWidth: 130, backgroundColor: "#2196F3", color: "#FFFFFF", borderRadius: "8px", height: "40px" }}
                        >
                            Search
                        </Button>
                    </Box>

                </Stack>

                <Table sx={{ width: '100%', height: '100%', marginBlock: 0 }} aria-label="numbers table">
                    <TableHead sx={{ p: 2 }}>
                        <TableRow>
                            <TableCell >Numbers</TableCell>
                            <TableCell>Region</TableCell>
                            <TableCell>SMS Capable</TableCell>
                            <TableCell align="center" sx={{ width: 120 }}>Options</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {numbers.map(({ number, country, smsCapable }, i) => (
                            <TableRow key={i} sx={{ '&:last-child td, &:last-child th': { border: 'none' }, borderBottom: "none" }}>
                                <TableCell>
                                    <Stack direction={'row'} alignItems={'center'} gap={1}>
                                        <img
                                            loading="lazy"
                                            width="30"
                                            height="20"
                                            srcSet={`https://flagcdn.com/w40/${country}.png 2x`}
                                            src={`https://flagcdn.com/w40/${country}.png`}
                                            alt="flag"
                                        />
                                        {number}
                                    </Stack>
                                </TableCell>
                                <TableCell>Seatle, WA, US</TableCell>
                                <TableCell>
                                    {smsCapable === "yes" ? (
                                        <SuccessCheckAvatar />
                                    ) : (
                                        <ErrorCloseAvatar />
                                    )}
                                </TableCell>
                                <TableCell align="center" sx={{ width: 120 }}>
                                    <Button variant='outlined' color="info" fullWidth sx={{ maxWidth: 125, maxHeight: 42 }}>
                                        Purchase
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Papper>
        </>
    );
};

export default PurchasedNumbers;
