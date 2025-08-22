/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PropTypes } from 'prop-types';
import Outer from '../Templates/Outer';
import Application from './Application';
import ThemeWrapper from './ThemeWrapper';
import ProtectedRoute from './ProtectedRoute';
import {
	Login,
	Register,
	LoginFullstack,
	RegisterFullstack,
	ResetPassword,
	ResetPasswordFullstack,
	ComingSoon,
	Maintenance,
	NotFoundDedicated,
} from '../pageListAsync';

window.__MUI_USE_NEXT_TYPOGRAPHY_VARIANTS__ = true;

const App = (props) => {
	const { history } = props;
	return (
		<ThemeWrapper>
			<BrowserRouter>
				<Routes>
					<Route path='/' element={<ProtectedRoute><Outer><Login /></Outer></ProtectedRoute>} />
					{/* <Route path='app/*' element={<Application history={history} />} /> */}
					<Route path="/app/*" element={<Application history={history} />} />
					<Route path='login' element={<ProtectedRoute><Outer><Login /></Outer></ProtectedRoute>} />
					<Route path='register' element={<ProtectedRoute><Outer><Register /></Outer></ProtectedRoute>} />
					<Route path='reset-password' element={<ProtectedRoute><Outer><ResetPassword /></Outer></ProtectedRoute>} />
					<Route path='login-firebase' element={<Outer><LoginFullstack /></Outer>} />
					<Route path='register-firebase' element={<Outer><RegisterFullstack /></Outer>} />
					<Route path='reset-password-firebase' element={<Outer><ResetPasswordFullstack /></Outer>} />
					<Route path='maintenance' element={<Outer><Maintenance /></Outer>} />
					<Route path='coming-soon' element={<Outer><ComingSoon /></Outer>} />
					<Route path='*' element={<NotFoundDedicated />} />
				</Routes>
			</BrowserRouter>
		</ThemeWrapper>
	);
};

App.propTypes = {
	history: PropTypes.object.isRequired,
};

export default App;
