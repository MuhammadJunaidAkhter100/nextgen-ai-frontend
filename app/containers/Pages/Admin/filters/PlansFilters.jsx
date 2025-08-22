import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Button, Grid } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FilterPopup from '../components/FilterPopup';

const PlansFilters = ({ filters, setFilters }) => {
    const [filtersOpen, setFiltersOpen] = useState(null);

    return (
        <>
            <Button
                variant='outlined'
                startIcon={<FilterListIcon />}
                endIcon={<ExpandMoreIcon />}
                onClick={(e) => setFiltersOpen(e.currentTarget)}
            >
                Filter
            </Button>

            {/* Filters */}
            <FilterPopup
                open={filtersOpen}
                handleClose={() => setFiltersOpen(null)}
                onApply={() => { }}
                onRest={() => { }}
            >
                <Grid container spacing={2.5}>
                    <Grid item xs={12}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                size={'small'}
                                label={'Start date'}
                                sx={{ width: '100%' }}
                                format='DD/MM/YYYY'
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid item xs={12}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                size={'small'}
                                sx={{ width: '100%' }}
                                label='End date'
                                format='DD/MM/YYYY'
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <InputLabel id="status-select-label">Status</InputLabel>
                            <Select
                                fullWidth
                                label="Status"
                                labelId="status-select-label"
                                MenuProps={{
                                    disableScrollLock: true,
                                }}
                            >
                                <MenuItem value={''}>None</MenuItem>
                                <MenuItem value={'active'}>Active</MenuItem>
                                <MenuItem value={'inactive'}>InActive</MenuItem>
                                <MenuItem value={'pending'}>Pending</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <InputLabel id="duration-select-label">Duration</InputLabel>
                            <Select
                                fullWidth
                                label="Duration"
                                labelId="duration-select-label"
                                MenuProps={{
                                    disableScrollLock: true,
                                }}
                            >
                                <MenuItem value={''}>None</MenuItem>
                                <MenuItem value={1}>1 Month</MenuItem>
                                <MenuItem value={3}>3 Months</MenuItem>
                                <MenuItem value={6}>6 Months</MenuItem>
                                <MenuItem value={12}>12 Months</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </FilterPopup>
        </>
    )
}

PlansFilters.propTypes = {
    filters: PropTypes.object.isRequired,
    setFilters: PropTypes.func.isRequired,
}

export default PlansFilters