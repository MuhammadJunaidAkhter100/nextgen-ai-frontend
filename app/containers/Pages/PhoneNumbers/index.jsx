/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import { Stack, Typography, Button, Box, Pagination } from '@mui/material';
import { SelectBox, SearchInput } from '../../../components/common';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import NumbersTable from './components/NumbersTable';

const PhoneNumbers = (props) => {
	const { intl } = props;
	const title = brand.name + ' - Purchased Phone Number';
	const description = brand.desc;
	const navigate = useNavigate();

	const [filters, setFilters] = useState({
		search: '',
		type: '',
	});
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
						p: 3,
						borderBottom: 1,
						borderColor: 'divider',
					}}
				>
					<Typography variant='h5' fontWeight={600} fontSize={20}>
						Purchased Phone Number
					</Typography>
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
							sx={{
								maxWidth: 200,
							}}
						/>
						<SelectBox
							onChange={(e) =>
								setFilters((prev) => ({ ...prev, type: e.target.value }))
							}
							value={filters.type}
							options={[
								{ value: 'United States', label: 'United States', code: 'us' },
								{
									value: 'United Kingdom',
									label: 'United Kingdom',
									code: 'gb',
								},
								{
									value: 'United Arab Emirates',
									label: 'United Arab Emirates',
									code: 'ae',
								},
							]}
							placeholder={'Select'}
						/>
						<Button
							variant='contained'
							onClick={() => navigate('/app/team/phone_numbers/purchase')}
							startIcon={<ShoppingBasketIcon />}
						>
							Purchese Numbers
						</Button>
					</Stack>
				</Stack>
				<Stack flexGrow={1} sx={{ px: 3, pt: 2, height: '100%' }}>
					<Box flexGrow={1}>
						<NumbersTable />
					</Box>
					<Stack sx={{ px: 3, py: 3 }} alignItems={'flex-end'}>
						<Pagination
							count={10}
							color='primary'
							showFirstButton
							showLastButton
						/>
					</Stack>
				</Stack>
			</Papper>
		</div>
	);
};

PhoneNumbers.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(PhoneNumbers);
