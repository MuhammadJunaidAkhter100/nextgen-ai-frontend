/* eslint-disable no-confusing-arrow */
/* eslint-disable prefer-arrow-callback */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Field, reduxForm } from 'redux-form';
import Button from '@mui/material/Button';
import { connect } from 'react-redux';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import InputAdornment from '@mui/material/InputAdornment';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Paper from '@mui/material/Paper';
import Icon from '@mui/material/Icon';
import CircularProgress from '@mui/material/CircularProgress';
import brand from 'enl-api/dummy/brand';
import logo from 'enl-images/logo.svg';
import { injectIntl, FormattedMessage } from 'react-intl';
import { closeMsgAction } from 'enl-redux/actions/authActions';
import { signIn, confirmSignUp, resendSignUpCode, confirmSignIn, fetchAuthSession } from 'aws-amplify/auth';
import { CheckboxRedux, TextFieldRedux } from './ReduxFormMUI';
import MessagesForm from './MessagesForm';
import messages from './messages';
import useStyles from './user-jss';

// validation functions
const required = (value) => (value === null ? 'Required' : undefined);
const emailValidation = (value) =>
	value && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)
		? 'Invalid email'
		: undefined;

const LinkBtn = React.forwardRef(function LinkBtn(props, ref) {
	// eslint-disable-line
	return <NavLink to={props.to} {...props} ref={ref} />; // eslint-disable-line
});

const LoginForm = (props) => {
	const { classes, cx } = useStyles();
	const {
		handleSubmit,
		pristine,
		submitting,
		intl,
		messagesAuth,
		closeMsg,
		loading,
	} = props;
	const [showPassword, setShowPassword] = useState(false);
	const mdUp = useMediaQuery((theme) => theme.breakpoints.up('md'));

	const handleClickShowPassword = () => setShowPassword(!showPassword);
	const handleMouseDownPassword = (event) => event.preventDefault();

	const [isConfirming, setIsConfirming] = useState(false);
	const [isMFAConfirming, setMFAIsConfirming] = useState(false);
	const [mfaConfirmationCode, setMFAConfirmationCode] = useState('');
	const [authError, setAuthError] = useState('');
	const [authSuccess, setAuthSuccess] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmationCode, setConfirmationCode] = useState('');
	const [loadings, setLoadings] = useState(false);
	const [resendLoading, setResendLoading] = useState(false);

	// const fetchTodo = async () => {
	// 	try {
	// 		const accessToken = localStorage.getItem('accessToken');
	// 		const response = await fetch('https://pleasantly-up-elf.ngrok-free.app/api/teams', {
	// 			method: 'GET', // Use appropriate method (GET, POST, etc.)
	// 			headers: {
	// 				Authorization: `Bearer ${accessToken}`,
	// 				'Content-Type': 'application/json',
	// 			},
	// 		});
	// 		const data = await response.json();
	// 		console.log(data);
	// 	} catch (error) {
	// 		console.error('Error fetching data:', error);
	// 	}
	// };

	// useEffect(() => {
	// 	console.log('Loadings state changed:', loadings);
	// 	console.log('email state changed:', email);
	// 	console.log('password state changed:', password);
	// 	console.log('isConfirming state changed:', isConfirming);
	// 	console.log('authError state changed:', authError);
	// 	console.log('authSuccess state changed:', authSuccess);
	// 	console.log('confirmationCode state changed:', confirmationCode);
	// 	// fetchTodo();
	// }, [loadings, email, password, isConfirming, authError, authSuccess, confirmationCode]);

	fetchAuthSession()
		.then(session => {
			// console.log(session);
			// If session is returned, it means the user is authenticated
			if (session.tokens !== undefined) {
				const authToken = session.tokens?.idToken?.toString();
				const accessToken = session.tokens?.accessToken.toString();
				// console.log(authToken);
				// console.log(accessToken);
				localStorage.setItem('accessToken', authToken);
				localStorage.setItem('userID', email); // session.userSub);
				const userRoles = session.tokens.idToken.payload['cognito:groups'];
				if (userRoles) {
					localStorage.setItem('userRoles', JSON.stringify(userRoles));
				}

				const token = localStorage.getItem('authToken'); // Replace with your method to get the token

				// Check if user exists in our API, if not create them
				fetch(process.env.REACT_APP_FLASK_APP_URL + '/api/user/login', {
					method: 'POST',
					mode: 'cors',
					headers: {
						'Content-Type': 'application/json',
						Authorization: `Bearer ${token}`, // Add the token to the Authorization header
					},
					body: JSON.stringify({ username: email })
				})
					.then(response => response.json())
					.then(data => {
						console.log('User sync result:', data);
						// No need to update localStorage here as it's already set above
						localStorage.setItem('user', JSON.stringify(data)); // Save user info
					})
					.catch(error => {
						console.error('Error syncing user with API:', error);
					});

				// Check if user exists in our API, if not create them
				fetch(process.env.REACT_APP_FLASK_APP_URL + '/api/user/login', {
					method: 'POST',
					mode: 'cors',
					headers: {
						'Content-Type': 'application/json',
						Authorization: `Bearer ${token}`, // Add the token to the Authorization header
					},
					body: JSON.stringify({ username: email })
				})
					.then(response => response.json())
					.then(data => {
						console.log('User sync result:', data);
						// No need to update localStorage here as it's already set above
						localStorage.setItem('user', JSON.stringify(data)); // Save user info
					})
					.catch(error => {
						console.error('Error syncing user with API:', error);
					});
			}
		})
		.catch(() => {
		});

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

	const signedIn = async (event) => {
		event.preventDefault();
		setLoadings(true);
		setAuthError('');
		setAuthSuccess('');

		try {
			const user = await signIn({ username: email, password });
			// console.log(user);
			// localStorage.setItem('user', JSON.stringify(user));
			if (user.isSignedIn) {
				await fetchAuthSession();

				// Redirect to app after successful login
				window.location.href = '/app';
			} else if (user.nextStep.signInStep === 'CONFIRM_SIGN_UP') {
				setAuthError('Your account is not confirmed.');
				setIsConfirming(true);
				await resendConfirmationCode({ preventDefault: () => { } });
			} else if (user.nextStep.signInStep === 'CONFIRM_SIGN_IN_WITH_EMAIL_CODE') {
				setAuthSuccess('A new Authentication Code has been sent to your email.');
				setMFAIsConfirming(true);
			} else {
				setAuthError(user.nextStep.signInStep);
			}
		} catch (error) {
			setAuthError(error.message);
			setLoadings(false);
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
			setAuthSuccess('Your account has been successfully verified. Logging you in...');
			setTimeout(function () {
				signedIn({ preventDefault: () => { } });
			}, 2000);
		} catch (error) {
			console.error('Confirmation error:', error);
			setAuthError(error.message);
			setLoadings(false);
		}
	};

	const handleMFAConfirmation = async (event) => {
		event.preventDefault();
		setLoadings(true);
		try {
			await confirmSignIn({ challengeResponse: mfaConfirmationCode });
			setAuthSuccess('Your account MFA has been successfully verified. Logging you in...');

			await fetchAuthSession();
			setTimeout(function () {
				window.location.href = '/app';
			}, 2000);
		} catch (error) {
			console.error('MFA Authentication error:', error);
			setAuthError(error.message);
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
					<FormattedMessage {...messages.login} />
				</Typography>
				<Button
					size='small'
					className={classes.buttonLink}
					component={LinkBtn}
					to='/register'
				>
					<Icon className={cx(classes.icon, classes.signArrow)}>
						arrow_forward
					</Icon>
					<FormattedMessage {...messages.createNewAccount} />
				</Button>
			</div>
			{messagesAuth !== null || '' ? (
				<MessagesForm
					variant='error'
					className={classes.msgUser}
					message={messagesAuth}
					onClose={closeMsg}
				/>
			) : (
				''
			)}
			<section className={classes.pageFormSideWrap}>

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

				{isConfirming ? (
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
				) : isMFAConfirming ? (
					<section>
						<Typography variant="h6">
							MFA Authentication
						</Typography>
						<form onSubmit={handleMFAConfirmation}>
							<Grid container spacing={2}>
								<Grid item xs={12}>
									<FormControl variant="standard" className={classes.formControl}>
										<Field
											name="mfaConfirmationCode"
											value={mfaConfirmationCode}
											onChange={(e) => setMFAConfirmationCode(e.target.value)}
											component={TextFieldRedux}
											placeholder="Authentication Code"
											label="Authentication Code"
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
										Verify Account MFA
									</Button>
								</Grid>
								<Grid item xs={12}>
									<Button
										variant="text"
										color="secondary"
										component="a"
										href="/login"
										disabled={loadings}
									>
										Back to Login
									</Button>

								</Grid>
							</Grid>
						</form>
					</section>
				) : (
					<section><form onSubmit={signedIn}>
						<div>
							<FormControl variant='standard' className={classes.formControl}>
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
						</div>
						<div>
							<FormControl variant='standard' className={classes.formControl}>
								<Field
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									name='password'
									component={TextFieldRedux}
									type={showPassword ? 'text' : 'password'}
									label={intl.formatMessage(messages.loginFieldPassword)}
									InputProps={{
										endAdornment: (
											<InputAdornment position='end'>
												<IconButton
													aria-label='Toggle password visibility'
													onClick={handleClickShowPassword}
													onMouseDown={handleMouseDownPassword}
													size='large'
												>
													{showPassword ? <VisibilityOff /> : <Visibility />}
												</IconButton>
											</InputAdornment>
										),
									}}
									required
									validate={required}
									className={classes.field}
								/>
							</FormControl>
						</div>
						<div className={classes.optArea}>
							<FormControlLabel
								className={classes.label}
								control={<Field name='checkbox' component={CheckboxRedux} />}
								label={intl.formatMessage(messages.loginRemember)}
							/>
							<Button
								size='small'
								component={LinkBtn}
								to='/reset-password'
								className={classes.buttonLink}
							>
								<FormattedMessage {...messages.loginForgotPassword} />
							</Button>
						</div>
						<div className={classes.btnArea}>
							<Button
								variant='contained'
								disabled={loadings}
								fullWidth
								color='primary'
								size='large'
								type='submit'
							>
								{loadings && (
									<CircularProgress
										size={24}
										className={classes.buttonProgress}
									/>
								)}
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
			</section>
		</Paper>
	);
};

LoginForm.propTypes = {
	handleSubmit: PropTypes.func.isRequired,
	pristine: PropTypes.bool.isRequired,
	submitting: PropTypes.bool.isRequired,
	intl: PropTypes.object.isRequired,
	messagesAuth: PropTypes.string,
	loading: PropTypes.bool,
	closeMsg: PropTypes.func.isRequired,
};

LoginForm.defaultProps = {
	messagesAuth: null,
	loading: false,
};

const LoginFormReduxed = reduxForm({
	form: 'loginForm',
	enableReinitialize: true,
})(LoginForm);

const mapDispatchToProps = {
	closeMsg: closeMsgAction,
};

const mapStateToProps = (state) => ({
	messagesAuth: state.authReducer.message,
	loading: state.authReducer.loading,
});

const LoginFormMapped = connect(
	mapStateToProps,
	mapDispatchToProps
)(LoginFormReduxed);

export default injectIntl(LoginFormMapped);
