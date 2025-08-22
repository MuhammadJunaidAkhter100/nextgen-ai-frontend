import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Box,
  Typography,
  Paper,
  LinearProgress,
  IconButton,
} from '@mui/material';
import UploadIcon2 from '../../containers/Pages/AgentSetting/assets/UploadIcon2.png';
import DeleteIcon from '../../containers/Pages/AgentSetting/assets/deleteIcon2.png';
import DocumentFile from '../../containers/Pages/AgentSetting/assets/DocumentFile.png';

const FileUpload = () => {
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);

  const onDrop = (acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      name: file.name,
      size: (file.size / 1024).toFixed(2) + ' KB',
      progress: 0,
    }));
    setFiles(newFiles);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const handleDelete = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
    setUploadProgress(0);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Paper
        {...getRootProps()}
        sx={{
          minHeight: 'unset !important', textAlign: 'center',
          border: '1px solid #E0E0E0',
          borderRadius: '8px',
          cursor: 'pointer',
          mt: 1,
          p:2 
        }}>
        <input {...getInputProps()} />
        {isDragActive ? (
          <Typography>Drop the files here...</Typography>
        ) : (
          <Box>
            <img src={UploadIcon2} alt="Upload" />
            <Typography variant="body1" color="textSecondary">
              <span style={{ color: "#40C4FF", fontWeight: "500" }}>Click to upload</span> or drag and drop
            </Typography>
            <Typography variant="caption" color="textSecondary">
              SVG, PDF, JPG or GIF (max. 800×400px)
            </Typography>
          </Box>
        )}
      </Paper>

      {files.map((file, index) => (
        <Paper
          key={index}
          sx={{
            display: 'flex',
            alignItems: 'center',
            mt: 2,
            p:2,  
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            minHeight: 'unset !important'
          }}
        >
                                <img src={DocumentFile} alt="Document Icon" style={{ width: '40px', height: '40px', marginRight: '12px' }} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="body2">{file.name}</Typography>
            <Typography variant="caption" color="textSecondary">
              {file.size}
            </Typography>
            <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
              <LinearProgress
                variant="determinate"
                value={uploadProgress}
                sx={{
                  flexGrow: 1,
                  height: 6,
                  borderRadius: 5,
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: '#40C4FF',
                  },
                }}
              />
              <Typography variant="body2" sx={{ ml: '8px' }}>
                {uploadProgress}%
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={() => handleDelete(index)}>
            <img src={DeleteIcon} alt="Delete" />
          </IconButton>
        </Paper>
      ))}
    </Box>
  );
};

export default FileUpload;
