/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import { Stack, Typography, Avatar, Button, Switch } from '@mui/material';
import { Select, MenuItem } from '@mui/material';
import { TextField } from '@mui/material';
import { SearchInput } from '../../../components/common';
import GroupIcon from '@mui/icons-material/Group';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DataTable from './DataTable';
import { usersRows } from './utils';

const UsersManagement = (props) => {
    const { intl } = props;
    const title = brand.name + ' - Users Management';
    const description = brand.desc;

    const columns = [
        {
            field: 'id',
            headerName: '#',
            maxWidth: 42,
            width: 42,
            align: 'center',
            headerAlign: 'center',
            resizable: false,
        },
        {
            field: 'name',
            headerName: 'User Name',
            flex: 1,
            renderCell: (params) => (
                <Stack direction={'row'} alignItems={'center'} gap={1.5}>
                    <Avatar sx={{ width: 32, height: 32, fontSize: 14, bgcolor: 'primary.main' }}>
                        {params?.value[0]}
                    </Avatar>
                    {params?.value}
                </Stack>
            )
        },
        {
            field: 'email',
            headerName: 'User Email',
            flex: 1,
        },
        {
            field: 'role',
            headerName: 'Role',
            flex: 1,
        },
        {
            field: 'last_active',
            headerName: 'Last Active',
            flex: 1,
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 160,
            align: 'center',
            headerAlign: 'center',
            resizable: false,
            renderCell: (params) => (
                <Switch size='small' checked={params.value} />
            )
        }
    ]

    return (
        <div>
            <Helmet>
                <title>{title}</title>
                <meta name='description' content={description} />
                <meta property='og:title' content={title} />
                <meta property='og:description' content={description} />
                <meta property='twitter:title' content={title} />
                <meta property='twitter:description' content={description} />
            </Helmet>

            <Papper disablePadding sx={{ display: 'flex', flexDirection: 'column' }}>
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
                            <GroupIcon fontSize='small' />
                        </Avatar>
                        <Typography variant='h5' fontWeight={600} fontSize={20}>
                            Manage Users
                        </Typography>
                    </Stack>
                    <Stack direction={'row'} gap={1}>
                        <TextField
                            fullWidth
                            variant='outlined'
                            placeholder="Invite by email (use , to add multiple emails)"
                            sx={{ minWidth: 360 }}
                        />
                        <Select
                            defaultValue={'agent'}
                            MenuProps={{ disableScrollLock: true }}
                            sx={{ minWidth: 100 }}
                        >
                            <MenuItem value="agent">Agent</MenuItem>
                            <MenuItem value="client">Client</MenuItem>
                            <MenuItem value="user">User</MenuItem>
                        </Select>
                        <Button
                            variant='contained'
                            sx={{ minWidth: 100 }}
                        >
                            Invite
                        </Button>
                    </Stack>
                </Stack>
                <Stack
                    direction={'row'}
                    alignItems={'center'}
                    gap={1}
                    justifyContent={'flex-end'}
                    sx={{
                        p: 2,
                        borderBottom: 1,
                        borderColor: 'divider',
                    }}
                >
                    <SearchInput placeholder={'Search name or email'} />
                    <Button
                        variant='outlined'
                        startIcon={<FilterListIcon />}
                        endIcon={<ExpandMoreIcon />}
                    >
                        Filter
                    </Button>
                </Stack>

                {/* Table */}
                <DataTable
                    rows={usersRows}
                    columns={columns}
                />
            </Papper>
        </div>
    )
}

UsersManagement.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(UsersManagement);
