import React, { useState } from 'react';
import { Box, Grid, Paper, Table, TableBody, TableCell, TableHead, TableRow, Button, 
    TableSortLabel, TableContainer, TablePagination ,Divider} from '@mui/material';

import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import CountCard from './CountCard';
import ExportCalls from '../../AgentSetting/assets/exportcall.png'

const Index = () => {
    const data = [
        { title: 'Total Calls', count: '4' },
        { title: 'Objective accomplished', count: '3%' },
        { title: 'Average call duration', count: '3m34s' },
    ];

    const tableColumn = [
        { id: 1, title: "Status", orderby: "status" },
        { id: 2, title: "Client Phone Number", orderby: "number" },
        { id: 3, title: "Duration", orderby: "duration" },
        { id: 4, title: "Assistant", orderby: "assistant" },
        { id: 5, title: "Campaign", orderby: "campaign" },
        { id: 6, title: "Date", orderby: "date" },
        { id: 7, title: "Answered By", orderby: "answeredBy" },
        { id: 8, title: "Cost", orderby: "cost" },
    ];

    const numbers = [
        { status: <Button variant="outlined" color="info">Completed</Button>, number: " +1 325 283 1577", country: 'us', duration: "5m20s", assistant: "Alex", campaign: "Promo", date: "2023-11-01", answeredBy: "John", cost: "$2.50" },
        { status: <Button variant="outlined" color="info">completed</Button>, number: "+1 325 283 1577", country: 'us', duration: "0m", assistant: "Sam", campaign: "Welcome", date: "2023-11-02", answeredBy: "N/A", cost: "$0.00" },
        { status: <Button variant="outlined" color="info">Completed</Button>, number: "+1 325 283 1577", country: 'us', duration: "4m15s", assistant: "Emma", campaign: "Holiday", date: "2023-11-03", answeredBy: "Alice", cost: "$1.80" },
    ];

    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('number');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const comparator = (a, b) => {
        if (a[orderBy] < b[orderBy]) {
            return order === 'asc' ? -1 : 1;
        }
        if (a[orderBy] > b[orderBy]) {
            return order === 'asc' ? 1 : -1;
        }
        return 0;
    };

    const sortedNumbers = numbers.sort(comparator);

    return (
        <>
            <Helmet>
                <title>{brand.name} - Dashboard</title>
            </Helmet>
            <Paper>
                <Box sx={{ p: 2 }}>
                    <Grid container spacing={1.5}>
                        {data.map((item, i) => (
                            <Grid key={i} item xs={12} sm={6} md={4}>
                                <CountCard {...item} filled={i} />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Paper>
            <Paper sx={{ width: '100%' }}>
                <Grid container spacing={2} alignItems="center" sx={{ mt: 2 , mb:2 }}>
                    <Grid item xs={12} container justifyContent="flex-end" spacing={2}>
                        <Grid item>
                            <Button variant="contained" size="large" color='info'>
                                <img src={ExportCalls} style={{width:"19px", height:"18px" , marginRight:"8px"}}/> Export Calls
                            </Button>
                        </Grid>
                    </Grid>
                </Grid>
                <Divider />
                <TableContainer component={Paper} sx={{
                    marginTop: 2,
                    maxHeight: 440,
                    overflowX: 'auto',
                    '&::-webkit-scrollbar': {
                        height: '15px',
                        border: "1px solid #2196F3",
                    },
                    '&::-webkit-scrollbar-track': {
                        backgroundColor: '#FFFFFF',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backgroundColor: '#E2E8F0',
                        borderRadius: '8px',
                        height: "10px",
                    },
                    '&::webkit-scrollbar-button:horizontal:decrement': {
                        color: 'white',
                    },
                    '&::webkit-scrollbar-button:horizontal:increment': {
                        color: 'white',
                    },
                }}>
                    <Table aria-label="numbers table" sx={{ minWidth: 1250 }}>
                        <TableHead>
                            <TableRow>
                                {tableColumn.map((item) => (
                                    <TableCell key={item.id}>
                                        <TableSortLabel
                                            active={orderBy === item.orderby}
                                            direction={orderBy === item.orderby ? order : 'asc'}
                                            onClick={() => handleRequestSort(item.orderby)}
                                        >
                                            {item.title}
                                        </TableSortLabel>
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {sortedNumbers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => (
                                <TableRow key={i}>
                                    {tableColumn.map((col) => (
                                        <TableCell key={col.id}>
                                            {col.orderby === "status" ? row.status : 
                                                col.orderby === "number" ? (
                                                    <Box display="flex" alignItems="center">
                                                        <img
                                                            loading="lazy"
                                                            width="30"
                                                            height="20"
                                                            src={`https://flagcdn.com/w40/${row.country}.png`} // Dynamically use row.country
                                                            alt="flag"
                                                            style={{ marginRight: 8 }}
                                                        />
                                                        {row.number}
                                                    </Box>
                                                ) : (
                                                    row[col.orderby]
                                                )
                                            }
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={numbers.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </TableContainer>
            </Paper>
        </>
    );
};

export default Index;
