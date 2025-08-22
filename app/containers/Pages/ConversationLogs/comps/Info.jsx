import React from 'react';
import { Papper } from 'enl-components';
import {
    Stack,
    Typography,
    Grid,
    Box,
} from '@mui/material';
import { Table, TableBody, TableHead, TableRow, TableCell } from '@mui/material';

const Info = () => {

    const dummyData = [
        { label: 'Type', value: 'Inbound' },
        { label: 'Status', value: 'Completed' },
        { label: 'Total Cost', value: '$0.38' },
        { label: 'Answered by', value: 'N/A' },
        { label: 'Duration', value: '1m 50s' },
        { label: 'Client phone number', value: '+1 517-833-0622' },
        { label: 'Agent', value: 'My new assistant' },
        { label: 'Agent phone number', value: '+1 517-833-0622' },
        { label: 'Campaign', value: 'Name' },
        { label: 'Lead', value: 'None' },
        { label: 'Updated at', value: '2024-10-14 18:07:10' },
        { label: 'Created at', value: '2024-10-14 18:07:10' },
        { label: 'Input variables', value: { varibale_1: 'Varibale 1', varibale_2: 'Varibale 2' } },
    ]

    return (
        <Papper disablePadding sx={{ minHeight: '100% !important', width: '100%' }}>
            <Stack
                direction={'row'}
                alignItems={'center'}
                gap={3}
                justifyContent={'space-between'}
                sx={{
                    px: 3,
                    py: 2
                }}
            >
                <Typography variant='h5' fontWeight={600} fontSize={18}>
                    Info
                </Typography>
            </Stack>
            <Box sx={{ p: 3, pt: 2, }}>
                <Grid container spacing={1}>
                    {dummyData.map((item, i) => typeof item?.value == 'object' ? (
                        <Grid item xs={12} key={i}>
                            <Typography variant='subtitle1' color={'textSecondary'}>
                                {item?.label}
                            </Typography>
                            <Box sx={{
                                bgcolor: 'background.default',
                                mt: 1,
                            }}>
                                <Table sx={{ m: 0 }}>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Name</TableCell>
                                            <TableCell>Value</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {Object.entries(item?.value).map(([key, val], i) => (
                                            <TableRow key={i}>
                                                <TableCell>{key}</TableCell>
                                                <TableCell>{val}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </Box>
                        </Grid>
                    ) : (
                        <Grid item xs={6} key={i}>
                            <Typography variant='subtitle1' color={'textSecondary'}>
                                {item?.label}
                            </Typography>
                            <Typography variant='subtitle1' sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                {item?.value}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Papper>
    )
}

export default Info
