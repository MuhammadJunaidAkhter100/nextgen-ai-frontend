import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';
import SmtpFormModal from './Modal/SmtpFormModal';
import SmtpDelModal from './Modal/SmtpDelModal';

const SmtpAuth = ({ authData, getEmailAuth, teamId }) => {
  
  const smtpAuthInfo = authData?.filter((item) => item?.type === 'SMTP');
  const [openModal, setOpenModal] = useState(false);
  const [openSmtpDelModal, setOpenSmtpDelModal] = useState(false);

  const [selectedID, setSelectedID] = useState('');

  return (
    <div>
      {
        smtpAuthInfo.length > 0 ? (
          smtpAuthInfo.map(item => (
            <Box key={item.id} display="flex" alignItems="center" sx={{ marginTop: 2, marginBottom: 2 }}>
              <Typography variant="body1" color="textPrimary" sx={{ marginLeft: 3 }}>
                <i className="fa-solid fa-envelope" />&nbsp;{item.email_address}
              </Typography>
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => {
                  setSelectedID(item.id);
                  setOpenSmtpDelModal(true);
                }}
                sx={{ marginLeft: 2 }}
              >
                Delete
                <i className='fa fa-trash' />
              </Button>
            </Box>
          ))
        ) : (
          <Button
            type='submit'
            size='large'
            variant='outlined'
            sx={{ marginTop: '8px', marginLeft: '12px' }}
            color='success'
            onClick={() => setOpenModal(true)}
          >
            <i className="fa-solid fa-envelope" />&nbsp;
            SMTP
          </Button>
        )}
      {
        openModal && (
          <SmtpFormModal
          teamId={teamId}
            openModal={openModal}
            setOpenModal={setOpenModal}
            getEmailAuth={getEmailAuth}
            smtpAuthInfo={smtpAuthInfo}
          />
        )
      }
      {
        openSmtpDelModal && (
          <SmtpDelModal
          teamId={teamId}
            openSmtpDelModal={openSmtpDelModal}
            setOpenSmtpDelModal={setOpenSmtpDelModal}
            selectedID={selectedID}
            smtpAuthInfo={smtpAuthInfo}
            getEmailAuth={getEmailAuth}
          />
        )
      }
    </div>
  );
};

export default SmtpAuth;
