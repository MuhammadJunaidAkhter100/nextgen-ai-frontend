import {
  call, fork, put, take, takeEvery, all
} from 'redux-saga/effects';
import { firebaseAuth, firebaseDb } from '../../firebase';
import history from '../../utils/history';
import {
  LOGIN_REQUEST,
  LOGIN_WITH_EMAIL_REQUEST,
  LOGOUT_REQUEST,
  REGISTER_WITH_EMAIL_REQUEST,
  REGISTER_WITH_EMAIL_SUCCESS,
  PASSWORD_FORGET_REQUEST,
} from '../constants/authConstants';
import {
  loginSuccess,
  loginFailure,
  logoutSuccess,
  logoutFailure,
  loginWithEmailSuccess,
  loginWithEmailFailure,
  syncUser,
  registerWithEmailSuccess,
  registerWithEmailFailure,
  createUserSuccess,
  createUserFailure,
  passwordForgetSuccess,
  passwordForgetFailure,
} from '../actions/authActions';

function getUrlVars() {
  const vars = {};
  const parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) { // eslint-disable-line
    vars[key] = value;
  });
  return vars;
}

function* loginSaga(provider) {
  try {
    const data = yield call(firebaseAuth.signInWithPopup, provider.payload.authProvider);
    yield put(loginSuccess(data));
    if (getUrlVars().next) {
      // Redirect to next route
      yield history.push(getUrlVars().next);
      window.location.href = '/app';
    } else {
      // Redirect to dashboard if no next parameter
      yield history.push('/app');
      window.location.href = '/app';
    }
  } catch (error) {
    yield put(loginFailure(error));
  }
}

function* loginWithEmailSaga(payload) {
  try {
    const data = yield call(firebaseAuth.signInWithEmailAndPassword, payload.email, payload.password);
    yield put(loginWithEmailSuccess(data));
    const { user } = data;
    const userID = user.email;
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('userID', userID);
    if (getUrlVars().next) {
      // Redirect to next route
      yield history.push(getUrlVars().next);
    } else {
      // Redirect to dashboard if no next parameter
      yield history.push('/app');
      window.location.href = '/app';
    }
  } catch (error) {
    yield put(loginWithEmailFailure(error));
  }
}

function* registerWithEmailSaga(payload) {
  try {
    const data = yield call(firebaseAuth.createUserWithEmailAndPassword, payload.email, payload.password);
    const { user } = data;
    const userID = user.email;
    const dataWithName = yield call(firebaseAuth.updateProfile, {
      displayName: payload.name,
    });
    yield put(registerWithEmailSuccess(dataWithName));
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('userID', userID);
    window.location.href = '/app';
    // Redirect to dashboard
    // fetch(process.env.REACT_APP_FLASK_APP_URL + '/api/user', {
    //   method: 'POST',
    //   mode: 'cors',
    //   headers: {
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({ username: userID })
    // })
    //   .then(response => response.json())
    //   .then(writedata => {
    //     console.log('created ' + writedata[0].id);
    //     // userID = writedata[0].id;
    //     // localStorage.setItem('userID', userID);
    //     // yield history.push('/app');
    //     window.location.href = '/app';
    //   });
  } catch (error) {
    yield put(registerWithEmailFailure(error));
  }
}

function* logoutSaga() {
  try {
    const data = yield call(firebaseAuth.signOut);
    yield put(logoutSuccess(data));
    localStorage.removeItem('user');
    localStorage.removeItem('userID');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userRoles');
    // Redirect to home
    yield history.replace('/');
  } catch (error) {
    yield put(logoutFailure(error));
  }
}

function* syncUserSaga() {
  const channel = yield call(firebaseAuth.channel);
  while (true) {
    const { user } = yield take(channel);
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('userID', user.email);
      // Check if user exists in our API, if not create them
      fetch(process.env.REACT_APP_FLASK_APP_URL + '/api/user', {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username: user.email })
      })
        .then(response => response.json())
        .then(data => {
          console.log('User sync result:', data);
          // No need to update localStorage here as it's already set above
        })
        .catch(error => {
          console.error('Error syncing user with API:', error);
        });
      yield put(syncUser(user));
    } else {
      yield put(syncUser(null));
    }
  }
}

function* createUserSaga({ credential }) {
  try {
    yield call(firebaseDb.create, 'user', {
      email: credential.email,
      displayName: credential.displayName,
      creationTime: credential.metadata.creationTime,
    });
    yield put(createUserSuccess(credential));
  } catch (error) {
    yield put(createUserFailure(error));
  }
}

function* passwordForgetSaga({ email }) {
  try {
    yield call(firebaseAuth.sendPasswordResetEmail, email);
    yield put(passwordForgetSuccess());
  } catch (error) {
    yield put(passwordForgetFailure(error));
  }
}

//= ====================================
//  WATCHERS
//-------------------------------------

function* loginRootSaga() {
  // yield fork(syncUserSaga);
  yield all([
    // takeEvery(LOGIN_REQUEST, loginSaga),
    // takeEvery(LOGIN_WITH_EMAIL_REQUEST, loginWithEmailSaga),
    // takeEvery(REGISTER_WITH_EMAIL_REQUEST, registerWithEmailSaga),
    // takeEvery(REGISTER_WITH_EMAIL_SUCCESS, createUserSaga),
    // takeEvery(LOGOUT_REQUEST, logoutSaga),
    // takeEvery(PASSWORD_FORGET_REQUEST, passwordForgetSaga)
  ]);
}

const authSagas = [
  fork(loginRootSaga),
];

export default authSagas;
