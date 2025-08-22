import React, { useState, useEffect } from 'react';
import { Button, Typography, Box, CircularProgress, Modal, Snackbar, Alert } from '@mui/material';

const TwilioDelModal = ({ openTwilioDelModal, setOpenTwilioDelModal, selectedID, twilioAuthInfo, getEmailAuth, teamId }) => {
  const [openSuccessSnackbar, setOpenSuccessSnackbar] = useState(false);
  const [openErrorSnackbar, setOpenErrorSnackbar] = useState(false);

  const handleDelete = () => {
    const accessToken = localStorage.getItem('accessToken'); // Retrieve the access token

    if (!accessToken) {
      console.error('Access token is missing');
      setOpenErrorSnackbar(true); // Display an error notification if applicable
      return;
    }

    let raw = JSON.stringify({
      team_id: teamId,
      type: 'TWILO_SENDGRID',
    });
    let requestOptions = {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${accessToken}` // Add the Authorization header
      },
      body: raw,
      redirect: 'follow'
    };
    fetch(`${process.env.REACT_APP_FLASK_APP_URL}/api/email-connection/delete/${selectedID}`, requestOptions)
      .then(response => {
        // response.status;
        // console.log(response);
        // fetchGoogleAuthData();
        // setOpenModal(false);
        if (response.ok) {
          setOpenSuccessSnackbar(true); // Show success message
          getEmailAuth();
          setTimeout(() => {
            setOpenTwilioDelModal(false);
            // window.location.reload()
          }, 1500);
          // setOpenModal(false);
        } else {
          throw new Error('Failed to delete');
        }
      })
      .catch(error => {
        console.error('Error:', error);
        setOpenErrorSnackbar(true); // Show error message
      });
  };
  return (
    <div>
      {/* Confirmation Modal */}
      <Snackbar open={openSuccessSnackbar} autoHideDuration={6000} onClose={() => setOpenSuccessSnackbar(false)}>
        <Alert onClose={() => setOpenSuccessSnackbar(false)} severity="success" sx={{ width: '100%' }}
          anchororigin={{ vertical: 'top', horizontal: 'right' }}
        >
          Deleted successfully!
        </Alert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar open={openErrorSnackbar} autoHideDuration={6000} onClose={() => setOpenErrorSnackbar(false)}
        anchororigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={() => setOpenErrorSnackbar(false)} severity="error" sx={{ width: '100%' }}>
          Error deleting item. Please try again.
        </Alert>
      </Snackbar>
      <Modal
        open={openTwilioDelModal}
        onClose={() => setOpenTwilioDelModal(false)}
        aria-labelledby="delete-confirmation-modal"
        aria-describedby="confirm-delete-action"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 500,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 1,
            textAlign: 'center'
          }}
        >
          <Typography id="delete-confirmation-modal" variant="h6">
            Confirm Delete &nbsp; <i className='fa fa-envelope' />
          </Typography>
          <Typography id="confirm-delete-action" sx={{ mt: 2 }}>
            Are you sure you want to delete this Twilio SendGrid email?
          </Typography>
          <Box mt={3} display="flex" justifyContent="space-between">
            <Button variant="outlined" color="primary" onClick={() => setOpenTwilioDelModal(false)}>
              Cancel
            </Button>
            <Button variant="contained" color="error" onClick={handleDelete}>
              Delete
            </Button>
          </Box>
        </Box>
      </Modal>
    </div>
  );
};

export default TwilioDelModal;
