import React from 'react';
import { Papper } from 'enl-components';
import {
    Stack,
    Typography,
    Grid,
    Box,
    Button,
} from '@mui/material';
import { Table, TableBody, TableHead, TableRow, TableCell } from '@mui/material';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';

const ExtractedVariables = () => {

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
                    Extracted Variables
                </Typography>
                <Button variant="outlined" size="small" startIcon={<ReplayRoundedIcon fontSize='small' />}>
                    Re-evaluate call
                </Button>
            </Stack>
            <Box sx={{ p: 3, pt: 2, }}>
                <Grid container spacing={1}>
                    <Grid item xs={12}>
                        <Typography variant='subtitle1' color={'textSecondary'}>
                            Input variables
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
                                    <TableRow>
                                        <TableCell>variable_1</TableCell>
                                        <TableCell>Variable 1</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </Papper>
    )
}

export default ExtractedVariables
