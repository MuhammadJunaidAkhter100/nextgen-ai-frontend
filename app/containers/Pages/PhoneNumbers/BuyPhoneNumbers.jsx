/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import {
	Stack,
	Typography,
	Button,
	TextField,
	Pagination,
	Box,
} from '@mui/material';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { SelectBox, SearchInput } from '../../../components/common';
import PurchaseNumbersTable from './components/PurchaseNumbersTable';

const BuyPhoneNumbers = (props) => {
	const { intl } = props;
	const title = brand.name + ' - Purchase Phone Number';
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
					<Stack>
						<Typography variant='h5' fontWeight={600} fontSize={20}>
							Purchase Phone Number
						</Typography>
						<Typography variant='body2' color={'text.secondary'}>
							Select and customer support and purchase phone numbers for
							AI-powered automated calling services, including feed generation
						</Typography>
					</Stack>
					<Button
						variant='contained'
						size='small'
						startIcon={<VerifiedUserIcon />}
						sx={{ borderRadius: 40 }}
						onClick={() => navigate('/app/team/phone_numbers')}
					>
						Purchased Numbers 4
					</Button>
				</Stack>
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
					<Stack ml={'auto'} gap={1} direction={'row'} alignItems={'center'}>
						<Typography variant='body2' color={'text.secondary'}>
							Filter by
						</Typography>
						<SearchInput
							onChange={(e) =>
								setFilters((prev) => ({ ...prev, search: e.target.value }))
							}
							value={filters?.search}
							placeholder={'Search'}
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
						<TextField placeholder='Area Code' />
					</Stack>
				</Stack>
				<Stack flexGrow={1} sx={{ px: 3, pt: 2, height: '100%' }}>
					<Box flexGrow={1}>
						<PurchaseNumbersTable />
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

BuyPhoneNumbers.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(BuyPhoneNumbers);
