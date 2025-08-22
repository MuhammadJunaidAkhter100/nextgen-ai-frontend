import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Stack, Typography, Button, Box ,Grid} from '@mui/material';
import {  ErrorCloseAvatar ,SuccessCheckAvatar} from '../../../../components/CheckBoxes/index';
import { SelectBox, SearchInput } from '../../../../components/common';

const Index = () => {
    const numbers = [
        { number: '+1 325 283 1577', country: 'us', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'us', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'gb', smsCapable: "no" },
        { number: '+1 325 283 1577', country: 'ee', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'br', smsCapable: "no" },
        { number: '+1 325 283 1577', country: 'aq', smsCapable: "yes" },
        { number: '+1 325 283 1577', country: 'br', smsCapable: "no" },
    ];

    const [filters, setFilters] = React.useState({ search: '', type: '' });

    return (
        <>
            <Typography component="h2" fontWeight={500} sx={{ mb: 1.5}}>
                Type
            </Typography>
            <Grid container spacing={4} sx={{ mb: 1}}>
                <Grid item xs={2}>
                    <Box
                        sx={{
                            border: "1px solid #D0D5DD",
                            borderRadius: "8px",
                            p: 0.3,
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 1,
                            backgroundColor: "#F9FAFB"
                        }}
                    >
                        <Button variant="outlined" size="small" color="info" fullWidth>
                            Internal
                        </Button>
                        <Button variant="text" size="small" color="info" fullWidth>
                            Twilio
                        </Button>
                    </Box>
                </Grid>
            </Grid>
            <Stack
                direction={'row'}
                alignItems={'center'}
                gap={3}
                justifyContent={'space-between'}
                sx={{
                    p: 3,
                    borderBottom: 1,
                    borderTop: 1,
                    borderColor: 'divider',
                }}
            >
                <Typography variant='h5' fontWeight={600} fontSize={20}>
                    Purchased Phone Numbers
                </Typography>
                <Button color="info" variant="outlined" fontWeight={400}>
                    Verify Existing number
                </Button>
                <Stack gap={1} direction={'row'} alignItems={'center'}>
                    <Typography variant='body2' color={'text.secondary'}>
                        Filter by
                    </Typography>
                    <SearchInput
                        onChange={(e) =>
                            setFilters((prev) => ({ ...prev, search: e.target.value }))
                        }
                        value={filters?.search}
                        placeholder={'Search Numbers'}
                        size='small'
                        sx={{ maxWidth: 200 }}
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
                        placeholder={'Search'}
                    />
                    <Button size="small" variant="contained" sx={{ backgroundColor: "#2196F3", color: "#FFFFFF" }} >
                        Purchase Numbers
                    </Button>
                </Stack>
            </Stack>
            <Table sx={{ width: '100%', height: '100%', marginBlock: 0 }} aria-label="numbers table">
                <TableHead>
                    <TableRow>
                        <TableCell >Numbers</TableCell>
                        <TableCell>Region</TableCell>
                        <TableCell>SMS Capable</TableCell>
                        <TableCell align="center" sx={{ width: 120 }}>Options</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {numbers.map(({ number, country, smsCapable }, i) => (
                        <TableRow key={i} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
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
                                {smsCapable === "no" ? (
                                    <SuccessCheckAvatar />
                                ) : (
                                    <ErrorCloseAvatar />
                                )}
                            </TableCell>
                            <TableCell align="center" sx={{ width: 120 }}>
                                <Button variant='outlined' color="info">
                                    Purchase
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    );
};

export default Index;
