/* eslint-disable */
import React from 'react';
import PropTypes from 'prop-types';
import { DataGrid as MuiDataGrid } from '@mui/x-data-grid';

const DataGrid = ({ rows, columns, loading, ...rest }) => {
    return (
        <MuiDataGrid
            rows={rows}
            columns={columns}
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
    )
}


DataGrid.propTypes = {
    rows: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
};

export default DataGrid
