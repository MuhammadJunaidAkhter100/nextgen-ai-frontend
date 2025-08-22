/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { DataGrid } from '@mui/x-data-grid';
import { Stack, IconButton } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import TableMenu from './components/TableMenu';

const DataTable = ({ rows, columns, loading, onDelete, onEdit, ...rest }) => {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleMenuOpen = (event, row) => {
        setAnchorEl({ event: event.currentTarget, row: row });
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const updatedColumns = [
        ...columns,
        {
            field: 'Actions',
            headerName: 'Actions',
            width: 100,
            align: 'center',
            headerAlign: 'center',
            resizable: false,
            renderCell: (params) => (
                <IconButton size='small' onClick={(e) => handleMenuOpen(e, params?.row)}>
                    <MoreVertIcon sx={{ fontSize: 18, color: 'text.primary' }} />
                </IconButton>
            )
        }
    ];

    return (
        <Stack sx={{ flexGrow: 1, p: 2 }}>
            <DataGrid
                rows={rows}
                columns={updatedColumns}
                disableColumnMenu
                disableColumnFilter
                disableColumnSorting
                disableRowSelectionOnClick
                loading={loading}
                columnHeaderHeight={42}
                pagination
                paginationMode='server'
                pageSizeOptions={[5, 10, 20, 30, 50, 100]}
                {...rest}
                sx={{
                    '.MuiDataGrid-columnHeader': {
                        '.MuiDataGrid-columnHeaderTitle': {
                            fontWeight: 500,
                            fontFamily: 'inter',
                        },
                        border: 'none',
                        '&:not(:last-child)': {
                            borderRight: 1,
                            borderRightColor: 'divider',
                        },
                    },
                    '.MuiDataGrid-cell': {
                        '&:not(:last-child)': {
                            borderRight: 1,
                            borderRightColor: 'divider',
                        },
                    },
                }}
            />
            {/* Action menu */}
            <TableMenu
                open={anchorEl}
                handleClose={handleMenuClose}
                onDeleteClick={onDelete}
                onEditClick={onEdit}
            />

        </Stack>
    )
}


DataTable.propTypes = {
    rows: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
};

export default DataTable
