/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { NavLink } from 'react-router-dom';
import { LoginForm, SelectLanguage } from 'enl-components';
import logo from 'enl-images/logo-light.png';
import ArrowBack from '@mui/icons-material/ArrowBack';
import useStyles from 'enl-components/Forms/user-jss';
import { FormattedMessage } from 'react-intl';
import messages from './messages';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { loginWithEmail } from 'enl-redux/actions/authActions';
import PropTypes from 'prop-types';

function Login(props) {
	const { handleLogin } = props;
	const { classes } = useStyles();
	const mdDown = useMediaQuery((theme) => theme.breakpoints.down('md'));

	const title = brand.name + ' - Login';
	const description = brand.desc;
	const [valueForm, setValueForm] = useState(null);

	const submitForm = (values) => setValueForm(values);

	useEffect(() => {
		if (valueForm) {
			// console.log(`You submitted:\n\n${valueForm.email}`);
			// window.location.href = '/app';
			handleLogin(valueForm.email, valueForm.password);
		}
	}, [valueForm]);

	return (
		<div className={classes.rootFull}>
			<Helmet>
				<title>{title}</title>
				<meta name='description' content={description} />
				<meta property='og:title' content={title} />
				<meta property='og:description' content={description} />
				<meta property='twitter:title' content={title} />
				<meta property='twitter:description' content={description} />
			</Helmet>
			<div className={classes.containerSide}>
				{!mdDown && (
					<div className={classes.opening}>
						<div className={classes.openingWrap}>
							<div className={classes.openingHead}>
								<NavLink to='/' className={classes.brand}>
									<img src={logo} alt={brand.name} />
								</NavLink>
							</div>
							<Typography variant='h3' component='h1' gutterBottom>
								<FormattedMessage {...messages.welcomeTitle} />
								&nbsp;
								{brand.name}
							</Typography>
							<Typography
								variant='h6'
								component='p'
								className={classes.subpening}
							>
								<FormattedMessage {...messages.welcomeSubtitle} />
							</Typography>
						</div>
						<div className={classes.openingFooter}>
							<NavLink to='/' className={classes.back}>
								<ArrowBack />
								&nbsp;back to site
							</NavLink>
							<div className={classes.lang}>
								<SelectLanguage />
							</div>
						</div>
					</div>
				)}
				<div className={classes.sideFormWrap}>
					<LoginForm onSubmit={(values) => submitForm(values)} />
				</div>
			</div>
		</div>
	);
}

Login.propTypes = {
	handleLogin: PropTypes.func.isRequired,
};

function LoginWrap(props) {
	const { handleLoginWithEmail } = props;
	return <Login handleLogin={handleLoginWithEmail} />;
}

LoginWrap.propTypes = { handleLoginWithEmail: PropTypes.func.isRequired };

const mapStateToProps = (state) => ({
	state: state.authReducer,
});

const mapDispatchToProps = (dispatch) => ({
	handleLoginWithEmail: bindActionCreators(loginWithEmail, dispatch),
});

const LoginMapped = connect(mapStateToProps, mapDispatchToProps)(LoginWrap);

export default LoginMapped;