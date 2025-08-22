import React, { useState } from 'react';
import { Modal, Box, Typography, TextField, Button, Snackbar, Alert } from '@mui/material';
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../../../../redux/slices/teamIdSlice';

const TwilioFormModal = ({ setOpenModal, openModal, twilioAuthInfo, getEmailAuth }) => {
    const teamId = useSelector(slicedSelectedTeamId);
    const userEmailAddress = useSelector(state => state.authReducer.user.email);
    console.log('TwilioFormModal > userEmailAddress:', userEmailAddress);

    const [openSuccessSnackbar, setOpenSuccessSnackbar] = useState(false);
    const [openErrorSnackbar, setOpenErrorSnackbar] = useState(false);
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        type: 'TWILIO_SENDGRID',
        // team_id: teamId,
        auth_token: '',
        // email_address:""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: !value ? 'This field is required' : '',
        }));
    };

    // Handle form submission
    const handleSubmit = async () => {
        const accessToken = localStorage.getItem('accessToken'); // Retrieve the access token

        if (!accessToken) {
            console.error('Access token is missing');
            setOpenErrorSnackbar(true); // Show an error notification if applicable
            return;
        }

        const newErrors = {};
        Object.keys(formData).forEach((field) => {
            if (!formData[field]) newErrors[field] = 'This field is required';
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return; // Stop submission if there are errors
        }

        let myHeaders = new Headers();
        myHeaders.append('Content-Type', 'application/json');
        myHeaders.append('Authorization', `Bearer ${accessToken}`); // Add the Authorization header

        let raw = JSON.stringify({
            type: 'TWILIO_SENDGRID',
            team_id: teamId,
            auth_token: formData.auth_token,
            email_address: userEmailAddress
        });

        let requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: raw,
            redirect: 'follow'
        };

        const apiUrl = `${process.env.REACT_APP_FLASK_APP_URL}/api/email-connection/add`;

        await fetch(apiUrl, requestOptions)
            .then(response => {
                console.log(response.status);
                if (response.status === 201) {
                    setOpenSuccessSnackbar(true);
                    setOpenModal(false);
                } else {
                    throw new Error('Failed to add connection');
                }
                getEmailAuth();
            })
            .catch(error => {
                console.error('Error:', error);
                setOpenErrorSnackbar(true);
            });
    };
    return (
        <div>
            <Snackbar open={openSuccessSnackbar} autoHideDuration={6000} onClose={() => setOpenSuccessSnackbar(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={() => setOpenSuccessSnackbar(false)} severity="success" sx={{ width: '100%' }}>
                    Twilio added successfully!
                </Alert>
            </Snackbar>

            {/* Error Snackbar */}
            <Snackbar open={openErrorSnackbar} autoHideDuration={6000} onClose={() => setOpenErrorSnackbar(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={() => setOpenErrorSnackbar(false)} severity="error" sx={{ width: '100%' }}>
                    Error adding connection. Please try again.
                </Alert>
            </Snackbar>
            <Modal
                open={openModal}
                onClose={() => setOpenModal(false)}
                aria-labelledby="custom-modal-title"
                aria-describedby="custom-modal-description"
            >
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 600,
                        bgcolor: 'background.paper',
                        boxShadow: 24,
                        p: 4,
                        borderRadius: 1,
                    }}
                >
                    <Typography id="custom-modal-title" variant="h6" component="h2" mb={2}>
                        Enter Twilio Details
                    </Typography>

                    <TextField
                        label="Paste the Authentication Token here"
                        name="auth_token"
                        value={formData?.auth_token}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                        error={!!errors?.auth_token}
                        helperText={errors?.auth_token}
                    />

                    <Box mt={3} display="flex" justifyContent="space-between">
                        <Button variant="outlined" color="primary" onClick={() => setOpenModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="contained" color="primary" onClick={handleSubmit}>
                            Submit
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </div>
    );
};

export default TwilioFormModal