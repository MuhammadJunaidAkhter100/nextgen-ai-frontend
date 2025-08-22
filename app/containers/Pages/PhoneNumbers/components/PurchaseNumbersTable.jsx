import React from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

const PurchaseNumbersTable = () => {

    const numbers = [
        { number: '+1 325 283 1577', country: 'us' },
        { number: '+1 325 283 1577', country: 'us' },
        { number: '+1 325 283 1577', country: 'gb' },
        { number: '+1 325 283 1577', country: 'ee' },
        { number: '+1 325 283 1577', country: 'br' },
        { number: '+1 325 283 1577', country: 'aq' },
    ]

    return (
        <Table sx={{ width: '100%', height: '100%', marginBlock: 0 }} aria-label="numbers table">
            <TableHead>
                <TableRow>
                    <TableCell>Numbers</TableCell>
                    <TableCell>Region</TableCell>
                    <TableCell align="center" sx={{ width: 120 }}>Options</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {numbers?.map(({ number, country }, i) => (
                    <TableRow
                        key={i}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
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
                        <TableCell align="center" sx={{ width: 120 }}>
                            <Button variant='outlined'>
                                Purchase
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

export default PurchaseNumbersTable
