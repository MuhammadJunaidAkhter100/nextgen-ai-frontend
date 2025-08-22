/* eslint-disable arrow-body-style */
/* eslint-disable indent */
/* eslint-disable no-tabs */

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NotFound from 'containers/Pages/Standalone/NotFoundDedicated';
import Outer from '../Templates/Outer';
import {
	Login,
	Register,
	LoginFullstack,
	RegisterFullstack,
	ResetPassword,
	ResetPasswordFullstack,
	ComingSoon,
	Maintenance,
} from '../pageListAsync';

const Auth = () => {
	return (
		<Outer>
			<Routes>
				<Route path='/login' component={Login} />
				<Route path='/register' component={Register} />
				<Route path='/reset-password' component={ResetPassword} />
				<Route path='/login-firebase' component={LoginFullstack} />
				<Route path='/register-firebase' component={RegisterFullstack} />
				<Route
					path='/reset-password-firebase'
					component={ResetPasswordFullstack}
				/>
				<Route path='/maintenance' component={Maintenance} />
				<Route path='/coming-soon' component={ComingSoon} />
				<Route component={NotFound} />
			</Routes>
		</Outer>
	);
};

export default Auth;
