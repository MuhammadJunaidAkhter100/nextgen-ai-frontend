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
import { Stack, Typography, Avatar, Button, Link } from '@mui/material';
import Groups2Icon from '@mui/icons-material/Groups2';
import { SearchInput } from '../../../components/common';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DataTable from './DataTable';
import { teamRows } from './utils';

const ResellerManagement = (props) => {
    const { intl } = props;
    const title = brand.name + ' - Teams Management';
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
            headerName: 'Team Name',
            flex: 1,
        },
        {
            field: 'email',
            headerName: 'Team Email',
            flex: 1,
        },
        {
            field: 'role',
            headerName: 'Team Role',
            flex: 1,
        },
        {
            field: 'current_plan',
            headerName: 'Current Plan',
            flex: 1,
            renderCell: (params) => (
                <Stack>
                    <Typography variant='subtitle2'>{params?.row?.current_plan?.name}</Typography>
                    <Typography variant='caption' color={'text.secondary'}>
                        {`${params?.row?.current_plan?.size}/members + ${params?.row?.current_plan?.minutes}/Call mins`}
                    </Typography>
                </Stack>
            )
        },
        {
            field: 'team_members',
            headerName: 'Team Members',
            flex: 1,
            renderCell: (params) => (
                <Stack justifyContent={'center'} height={'100%'}>
                    <Typography variant='body2'>{params.value} - <Link>View Members</Link> </Typography>
                </Stack>
            )
        },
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
                            <Groups2Icon fontSize='small' />
                        </Avatar>
                        <Typography variant='h5' fontWeight={600} fontSize={20}>
                            Manage Resellers
                        </Typography>
                    </Stack>

                    <Stack
                        direction={'row'}
                        alignItems={'center'}
                        gap={1}
                    >
                        <SearchInput placeholder={'Search name'} />
                        <Button
                            variant='outlined'
                            startIcon={<FilterListIcon />}
                            endIcon={<ExpandMoreIcon />}
                        >
                            Filter
                        </Button>
                    </Stack>
                </Stack>

                {/* Table */}
                <DataTable
                    rows={teamRows}
                    columns={columns}
                />
            </Papper>
        </div>
    )
}

ResellerManagement.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(ResellerManagement);
