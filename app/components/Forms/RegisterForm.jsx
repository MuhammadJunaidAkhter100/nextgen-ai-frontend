/* eslint-disable no-confusing-arrow */
/* eslint-disable prefer-arrow-callback */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { Field, reduxForm } from 'redux-form';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import brand from 'enl-api/dummy/brand';
import logo from 'enl-images/logo.svg';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Icon from '@mui/material/Icon';
import CircularProgress from '@mui/material/CircularProgress';
import { signUp, confirmSignUp, resendSignUpCode } from 'aws-amplify/auth';
import { injectIntl, FormattedMessage } from 'react-intl';
import { closeMsgAction } from 'enl-redux/actions/authActions';
import { CheckboxRedux, TextFieldRedux } from './ReduxFormMUI';
import MessagesForm from './MessagesForm';
import messages from './messages';
import useStyles from './user-jss';
import axios from 'axios';

// validation functions
const required = (value) => (value === null ? 'Required' : undefined);
const emailValidation = (value) =>
	value && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)
		? 'Invalid email'
		: undefined;

const passwordsMatch = (value, allValues) => {
	if (value !== allValues.password) {
		return 'Passwords dont match';
	}
	return undefined;
};

const LinkBtn = React.forwardRef(function LinkBtn(props, ref) {
	// eslint-disable-line
	return <NavLink to={props.to} {...props} ref={ref} />; // eslint-disable-line
});

const RegisterForm = (props) => {
	const { classes, cx } = useStyles();
	const mdUp = useMediaQuery((theme) => theme.breakpoints.up('md'));

	const {
		handleSubmit,
		pristine,
		submitting,
		intl,
		messagesAuth,
		closeMsg,
		loading,
	} = props;

	const [isConfirmation, setIsConfirmation] = useState(false);
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmationCode, setConfirmationCode] = useState('');
	const [resendLoading, setResendLoading] = useState(false);
	const [authError, setAuthError] = useState('');
	const [authSuccess, setAuthSuccess] = useState('');
	const [loadings, setLoadings] = useState(false);

	const resendConfirmationCode = async (event) => {
		event.preventDefault();
		setResendLoading(true);
		setAuthError('');
		setAuthSuccess('');

		try {
			const user = await resendSignUpCode({
				username: email
			});
			setAuthSuccess('A new confirmation code has been sent to your email.');
		} catch (error) {
			setAuthError(error.message);
		} finally {
			setResendLoading(false);
		}
	};

	const handleSignup = async (event) => {
		event.preventDefault();
		setLoadings(true);
		setAuthError('');
		setAuthSuccess('');
		try {
			const user = await signUp({
				username: email,
				password,
				attributes: { email },
			});

			if (!user.isSignUpComplete) {
				if (user.nextStep.signUpStep === 'CONFIRM_SIGN_UP') {
					setIsConfirmation(true);
					setAuthSuccess('Sign-up successful! Please check your email to verify your account.');
					setAuthError(null);
				} else {
					setAuthError(user.nextStep.signUpStep);
				}
			} else {
				setAuthError('Creating new account failed.');
				setAuthSuccess(null);
			}
		} catch (error) {
			console.error('Signup error:', error);
			setAuthError(error.message);
			setAuthSuccess(null);
		} finally {
			setLoadings(false);
		}
	};

	const handleConfirmation = async (event) => {
		event.preventDefault();
		setLoadings(true);
		setAuthError('');
		setAuthSuccess('');
		try {
			await confirmSignUp({
				username: email, confirmationCode
			});
			await axios.post(`${process.env.REACT_APP_FLASK_APP_URL}/api/user`, { username: email });
			setAuthSuccess('Account successfully verified.');
			setTimeout(() => {
				window.location.href = '/login';
			}, 1500);
		} catch (error) {
			console.error('Confirmation error:', error);
			setAuthError(error.message);
			setAuthSuccess(null);
			setLoadings(false);
		}
	};

	return (
		<Paper className={classes.sideWrap}>
			{!mdUp && (
				<div className={classes.headLogo}>
					<NavLink to='/' className={classes.brand}>
						<img src={logo} alt={brand.name} />
						{brand.name}
					</NavLink>
				</div>
			)}
			<div className={classes.topBar}>
				<Typography variant='h4' className={classes.title}>
					<FormattedMessage {...messages.register} />
				</Typography>
				<Button
					size='small'
					className={classes.buttonLink}
					component={LinkBtn}
					to='/login'
				>
					<Icon className={cx(classes.icon, classes.signArrow)}>
						arrow_forward
					</Icon>
					<FormattedMessage {...messages.toAccount} />
				</Button>
			</div>
			{messagesAuth && (
				<MessagesForm
					variant="error"
					className={classes.msgUser}
					message={messagesAuth}
					onClose={closeMsg}
				/>
			)}
			{authError && (
				<MessagesForm
					variant="error"
					className={classes.msgUser}
					message={authError}
					onClose={() => setAuthError(null)}
				/>
			)}
			{authSuccess && (
				<MessagesForm
					variant='success'
					className={classes.msgUser}
					message={authSuccess}
					onClose={() => setAuthSuccess(false)}
				/>
			)}
			{isConfirmation ? (
				<section>
					<Typography variant="h6">
						Email Verification
					</Typography>
					<form onSubmit={handleConfirmation}>
						<Grid container spacing={2}>
							<Grid item xs={12}>
								<FormControl variant="standard" className={classes.formControl}>
									<Field
										name="confirmationCode"
										value={confirmationCode}
										onChange={(e) => setConfirmationCode(e.target.value)}
										component={TextFieldRedux}
										placeholder="Confirmation Code"
										label="Confirmation Code"
										validate={[required]}
										required
										className={classes.field}
									/>
								</FormControl>
							</Grid>
							<Grid item xs={12}>
								<Button
									variant="contained"
									fullWidth
									color="primary"
									type="submit"
									disabled={loadings}
								>
									{loadings && <CircularProgress size={24} className={classes.buttonProgress} />}
									Verify Account
								</Button>
							</Grid>
							<Grid item xs={12}>
								<Button
									variant='text'
									color='secondary'
									onClick={resendConfirmationCode}
									disabled={resendLoading}
								>
									{resendLoading ? 'Resending...' : 'Resend Code'}
								</Button>
							</Grid>
						</Grid>
					</form>
				</section>
			) : (
				<section>
					<form onSubmit={handleSignup}>
						<FormControl variant="standard" className={classes.formControl}>
							<Field
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								name='email'
								component={TextFieldRedux}
								placeholder={intl.formatMessage(messages.loginFieldEmail)}
								label={intl.formatMessage(messages.loginFieldEmail)}
								required
								validate={[required, emailValidation]}
								className={classes.field}
							/>
						</FormControl>
						<Grid container spacing={3}>
							<Grid item xs={12} sm={6}>
								<FormControl variant='standard' className={classes.formControl}>
									<Field
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										name='password'
										component={TextFieldRedux}
										type='password'
										label={intl.formatMessage(messages.loginFieldPassword)}
										required
										validate={[required, passwordsMatch]}
										className={classes.field}
									/>
								</FormControl>
							</Grid>
							<Grid item xs={12} sm={6}>
								<FormControl variant='standard' className={classes.formControl}>
									<Field
										name='passwordConfirm'
										component={TextFieldRedux}
										type='password'
										label={intl.formatMessage(messages.loginFieldRetypePassword)}
										required
										validate={[required, passwordsMatch]}
										className={classes.field}
									/>
								</FormControl>
							</Grid>
						</Grid>
						<FormControlLabel
							control={
								<Field
									name='checkbox'
									required
									component={CheckboxRedux}
									className={classes.agree}
								/>
							}
							label={intl.formatMessage(messages.aggree)}
						/>
						<a href="/terms-conditions" target="_blank" className={classes.link}>
							<FormattedMessage {...messages.terms} />
						</a>
						<div className={classes.btnArea}>
							<Button
								variant='contained'
								fullWidth
								disabled={loadings}
								color='primary'
								type='submit'
							>
								{loadings && <CircularProgress size={24} className={classes.buttonProgress} />}
								<FormattedMessage {...messages.loginButtonContinue} />
								{!loadings && (
									<ArrowForward
										className={cx(
											classes.rightIcon,
											classes.iconSmall,
											classes.signArrow
										)}
										disabled={submitting || pristine}
									/>
								)}
							</Button>
						</div>
					</form>
				</section>
			)}
		</Paper>
	);
};

RegisterForm.propTypes = {
	handleSubmit: PropTypes.func.isRequired,
	pristine: PropTypes.bool.isRequired,
	submitting: PropTypes.bool.isRequired,
	intl: PropTypes.object.isRequired,
	messagesAuth: PropTypes.string,
	closeMsg: PropTypes.func.isRequired,
	loading: PropTypes.bool.isRequired,
	classes: PropTypes.object.isRequired,
	cx: PropTypes.func.isRequired,
};

RegisterForm.defaultProps = {
	messagesAuth: null,
};

const RegisterFormReduxed = reduxForm({
	form: 'registerForm',
	enableReinitialize: true,
})(RegisterForm);

const mapDispatchToProps = (dispatch) => ({
	closeMsg: () => dispatch(closeMsgAction()),
});

const RegisterFormMapped = connect(
	null,
	mapDispatchToProps
)(RegisterFormReduxed);

export default injectIntl(RegisterFormMapped);
