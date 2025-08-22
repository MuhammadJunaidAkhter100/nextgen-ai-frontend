/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable no-confusing-arrow */
/* eslint-disable object-curly-newline */
/* eslint-disable indent */
/* eslint-disable no-tabs */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { Field, reduxForm } from 'redux-form';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import brand from 'enl-api/dummy/brand';
import logo from 'enl-images/logo-light.png';
import CircularProgress from '@mui/material/CircularProgress';
import Type from 'enl-styles/Typography.scss';
import { resetPassword, confirmResetPassword, signIn } from 'aws-amplify/auth';
import { injectIntl, FormattedMessage } from 'react-intl';
import { closeMsgAction } from 'enl-redux/actions/authActions';
import { TextFieldRedux } from './ReduxFormMUI';
import MessagesForm from './MessagesForm';
import messages from './messages';
import useStyles from './user-jss';

// validation functions
const required = (value) => (value === null ? 'Required' : undefined);
const emailValidation = (value) =>
	value && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)
		? 'Invalid email'
		: undefined;

const ResetForm = (props) => {
	const { classes, cx } = useStyles();
	const { handleSubmit, pristine, submitting, intl, messagesAuth, closeMsg } =
		props;

	const [showPassword, setShowPassword] = useState(false);
	const handleClickShowPassword = () => setShowPassword(!showPassword);
	const handleMouseDownPassword = (event) => event.preventDefault();

	const [isConfirming, setIsConfirming] = useState(false);
	const [authError, setAuthError] = useState('');
	const [authSuccess, setAuthSuccess] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmationCode, setConfirmationCode] = useState('');
	const [loadings, setLoadings] = useState(false);

	const resetPasswordCode = async (event) => {
		event.preventDefault();
		setLoadings(true);
		setAuthError('');
		setAuthSuccess('');

		try {
			const user = await resetPassword({
				username: email
			});

			if (!user.isPasswordReset) {
				if (user.nextStep.resetPasswordStep === 'CONFIRM_RESET_PASSWORD_WITH_CODE') {
					setAuthSuccess('A new reset password code has been sent to your email.');
					setIsConfirming(true);
				}
			} else {
				setAuthError(user.nextStep.resetPasswordStep);
			}
		} catch (error) {
			setAuthError(error.message);
		} finally {
			setLoadings(false);
		}
	};

	const confirmedResetPassword = async (event) => {
		event.preventDefault();
		setLoadings(true);
		setAuthError('');
		setAuthSuccess('');
		try {
			await confirmResetPassword({
				username: email, newPassword: password, confirmationCode
			});
			setAuthSuccess('Your account new password has been successfully updated. Please login...');
			setTimeout(function () {
				window.location.href = '/login';
			}, 2000);
		} catch (error) {
			console.error('Confirmation error:', error);
			setAuthError(error.message);
			setLoadings(false);
		}
	};

	return (
		<section>
			<div className={Type.textCenter}>
				<NavLink to='/' className={cx(classes.brand, classes.centerFlex)}>
					<img src={logo} alt={brand.name} />
				</NavLink>
			</div>
			<Paper className={classes.paperWrap}>
				<Typography
					variant='h4'
					className={cx(classes.title, Type.textCenter)}
					gutterBottom
				>
					<FormattedMessage {...messages.resetTitle} />
				</Typography>
				<Typography
					variant='caption'
					component='p'
					className={classes.subtitle}
					gutterBottom
					align='center'
				>
					<FormattedMessage {...messages.resetSubtitle} />
				</Typography>
				<section className={classes.formWrap}>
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
								Setup new password
							</Typography>
							<form onSubmit={confirmedResetPassword}>
								<Grid container spacing={2}>
									<Grid item xs={12}>
										<FormControl variant="standard" className={classes.formControl}>
											<Field
												name="confirmationCode"
												value={confirmationCode}
												onChange={(e) => setConfirmationCode(e.target.value)}
												component={TextFieldRedux}
												placeholder="Password Reset Code"
												label="Password Reset Code"
												validate={[required]}
												required
												className={classes.field}
											/>
										</FormControl>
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
											Submit
										</Button>
									</Grid>
								</Grid>
							</form>
						</section>
					) : (
						<section>
							<form onSubmit={resetPasswordCode}>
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
								<div className={classes.btnArea}>
									<Button
										variant='contained'
										color='primary'
										type='submit'
										disabled={loadings}
									>
										{loadings && <CircularProgress size={24} className={classes.buttonProgress} />}
										<FormattedMessage {...messages.resetButton} />
										<ArrowForward
											className={cx(
												classes.rightIcon,
												classes.iconSmall,
												classes.signArrow
											)}
											disabled={submitting || pristine}
										/>
									</Button>
								</div>
							</form>
						</section >
					)}
				</section >
			</Paper >
		</section >
	);
};

ResetForm.propTypes = {
	handleSubmit: PropTypes.func.isRequired,
	pristine: PropTypes.bool.isRequired,
	submitting: PropTypes.bool.isRequired,
	messagesAuth: PropTypes.string,
	closeMsg: PropTypes.func.isRequired,
	intl: PropTypes.object.isRequired,
};

ResetForm.defaultProps = {
	messagesAuth: null,
};

const ResetFormReduxed = reduxForm({
	form: 'resetForm',
	enableReinitialize: true,
})(ResetForm);

const mapDispatchToProps = {
	closeMsg: closeMsgAction,
};

const mapStateToProps = (state) => ({
	messagesAuth: state.authReducer.message,
});

const ResetFormMapped = connect(
	mapStateToProps,
	mapDispatchToProps
)(ResetFormReduxed);

export default injectIntl(ResetFormMapped);
