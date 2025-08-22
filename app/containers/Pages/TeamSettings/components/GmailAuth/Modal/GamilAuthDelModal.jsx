import React, { useState, useEffect } from 'react';
import { Button, Typography, Box, CircularProgress, Modal, Snackbar, Alert } from '@mui/material';
import axios from 'axios';

const GamilAuthDelModal = ({ googleAuthData, teamId, openModal, getEmailAuth, setOpenModal, selectedID, userEmail, googleAuthToken }) => {
  const [openSuccessSnackbar, setOpenSuccessSnackbar] = useState(false);
  const [openErrorSnackbar, setOpenErrorSnackbar] = useState(false);

  // Perform delete action
  const handleDelete = () => {
    const accessToken = localStorage.getItem('accessToken'); // Retrieve the access token

    if (!accessToken) {
      console.error('Access token is missing');
      setOpenErrorSnackbar(true); // Display an error notification if applicable
      return;
    }

    let raw = JSON.stringify({
      team_id: teamId,
      type: 'GOOGLE_OAUTH',
      email_address: userEmail,
      auth_token: googleAuthToken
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
        if (response.ok) {
          setOpenSuccessSnackbar(true); // Show success message
          getEmailAuth();
          setTimeout(() => {
            setOpenModal(false);
            // window.location.reload();
          }, 1500);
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
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          Deleted successfully!
        </Alert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar open={openErrorSnackbar} autoHideDuration={6000} onClose={() => setOpenErrorSnackbar(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={() => setOpenErrorSnackbar(false)} severity="error" sx={{ width: '100%' }}>
          Error deleting item. Please try again.
        </Alert>
      </Snackbar>

      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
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
            Are you sure you want to delete this google email?
          </Typography>
          <Box mt={3} display="flex" justifyContent="space-between">
            <Button variant="outlined" color="primary" onClick={() => setOpenModal(false)}>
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

export default GamilAuthDelModal;
