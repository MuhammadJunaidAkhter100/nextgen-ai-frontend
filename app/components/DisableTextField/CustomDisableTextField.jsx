// CustomTextField.js
import React from 'react';
import { TextField } from '@mui/material';

const CustomTextField = ({ 
    value, 
    disabled, 
    onUpdate, 
    placeholder = "Enter text here", 
    maxRows = 4,
    className,
    ...props 
}) => {
    return (
        <TextField
            fullWidth
            multiline
            maxRows={maxRows}
            disabled={disabled}
            placeholder={placeholder}
            value={value}
            className={className}
            onChange={(e) => onUpdate && onUpdate(e.target.value)}
            sx={{
                '& .MuiOutlinedInput-root': {
                    backgroundColor: '#F7F7F7',
                    border: '1px solid #D0D5DD',
                    borderRadius: '8px',
                    p: 0,
                    color: '#515B6F',
                    lineHeight: '24px',
                    fontWeight: 500,
                },
                '& .MuiOutlinedInput-notchedOutline': {
                    border: 'none',
                },
                '& .Mui-disabled': {
                    WebkitTextFillColor: '#515B6F',
                },
            }}
            {...props} // Pass other props to TextField
        />
    );
};

export default CustomTextField;
