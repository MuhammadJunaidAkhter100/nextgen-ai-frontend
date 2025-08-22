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
import { ErrorWrap } from 'enl-components';
import { injectIntl } from 'react-intl';
import messages from 'enl-components/Error/messages';

const title = brand.name + ' - Aplication Error';
const description = brand.desc;

function Error(props) {
	const { intl } = props;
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
			<ErrorWrap title='500' desc={intl.formatMessage(messages.title502)} />
		</div>
	);
}

Error.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(Error);
