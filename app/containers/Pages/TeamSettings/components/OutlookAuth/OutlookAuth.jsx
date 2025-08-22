import React, { useEffect } from 'react';
import {
  Box,
  Button,
  FormControlLabel,
  FormControl,
  Grid,
  IconButton,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import axios from 'axios';

const OutlookAuth = ({authData}) => {

  const handleOutlookAuth = () => {
    const authUrl = `${process.env.OutlookAuthEndpoint}?client_id=${process.env.OutlookClientId}&redirect_uri=${process.env.OutlookRedirectUrl}&response_type=code&scope=${encodeURIComponent(process.env.OutlookScopes)}`;
    window.location.href = authUrl;
  };

  const exchangeCodeForTokenn = async (code) => {
    try {
      const res = await axios.post(process.env.OutlookTokenEndpoint, new URLSearchParams({
        code,
        client_id: process.env.OutlookClientId,
        client_secret: process.env.OutLookClientSecretKey,
        redirect_uri: process.env.OutlookRedirectUrl,
        grant_type: 'authorization_code'
      }));

      // eslint-disable-next-line camelcase
      const { access_token } = res.data;
      console.log('Access Token:', access_token);

      // Optional: Save access token in local storage or state for future API calls
    } catch (error) {
      console.error('Error exchanging code for token:', error);
    }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    if (code) {
      exchangeCodeForTokenn(code);
      window.history.replaceState({}, document.title, process.env.OutlookRedirectUrl); // Clean up URL
    }
  }, []);
  return (
    <div>

      <Button
        type='submit'
        size='large'
        variant='outlined'
        sx={{ marginTop: '8px', marginLeft: '12px' }}
        onClick={handleOutlookAuth}
      >
        <i className="fa-brands fa-windows" />&nbsp;
        Link Outlook
      </Button>

    </div>
  );
};

export default OutlookAuth;
