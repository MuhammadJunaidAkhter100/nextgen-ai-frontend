/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Papper } from 'enl-components';
import { Stack, Grid } from '@mui/material';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import CircularProgress from '@mui/material/CircularProgress';
import PauseIcon from '@mui/icons-material/Pause';
import Card from '@mui/material/Card';
import Slide from '@mui/material/Slide';
import Tooltip from '@mui/material/Tooltip';
import InfoIcon from '@mui/icons-material/Info';
// import Slider from 'react-slick';
import 'enl-styles/vendors/slick-carousel/slick-carousel.css';
import 'enl-styles/vendors/slick-carousel/slick.css';
import 'enl-styles/vendors/slick-carousel/slick-theme.css';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import {
	// fakeData,
	usStates,
	// trueFalse,
	directionOptions,
	sensitivityOptions,
	responseOptions,
	creativityOptions,
	// voiceAgents,
	phtVoiceAgents,
	elevenLabsVoices,
	openAIRealtimeVoiceConfigs
} from '../../AgentPage/MakeData';
import Sliderbar from './Sliderbar';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import Modal from '@mui/material/Modal';
const settings = {
	dots: true,
	infinite: true,
	speed: 500,
	slidesToShow: 5,
	slidesToScroll: 1,
	swipe: true,
	touchMove: true,
	draggable: true,
	vertical: false,
};

const modalStyle = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	bgcolor: 'background.paper',
	border: '2px solid #000',
	boxShadow: 24,
	padding: '16px'
};

function AgentCreation({ onSave, fetchedAgent, fetchedVoices }) {
	console.log(fetchedAgent, 'fetchedAgent');
	const [validationErrors, setValidationErrors] = useState({});

	const [active, setActive] = useState('False');
	const [name, setName] = useState();
	const [phoneNumber, setPhoneNumber] = useState('');
	const [greeting, setGreeting] = useState('');
	const [hangupMessage, setHangupMessage] = useState('');
	const [instructions, setInstructions] = useState('');
	const [language, setLanguage] = useState('');
	const [direction, setDirection] = useState('');
	const [sensitivity, setSensitivity] = useState('');
	const [interruptSecurity, setInterruptSecurity] = useState(0.1);
	const [responseSpeed, setResponseSpeed] = useState(0.1);
	const [aiCreativity, setAiCreativity] = useState(false);
	const [voiceAgent, setVoiceAgent] = useState('');
	const [timeZone, setTimeZone] = useState('');
	const [scenarioStart, setScenarioStart] = useState(false);
	const [qualityDisclaimer, setQualityDisclaimer] = useState(false);
	const [postCallAnalysis, setPostCallAnalysis] = useState(false);
	const [strictMode, setStrictMode] = useState(false);
	const [emailTranscript, setEmailTranscript] = useState(false);
	const [experimentalTranscription, setExperimentalTranscription] =
		useState(false);
	const [keyPhrases, setKeyPhrases] = useState('');
	const [autoDeleteTranscripts, setAutoDeleteTranscripts] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [currentPlaying, setCurrentPlaying] = useState(null);
	const [audioInstance, setAudioInstance] = useState(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const { agentid } = useParams();
	const [openModal, setOpenModal] = useState(false);
	const [voiceType, setVoiceType] = useState('');
	const [voiceName, setVoiceName] = useState('');
	const [voiceDescription, setVoiceDescription] = useState('');
	const [voiceId, setVoiceId] = useState('');
	const [agentType, setAgentType] = useState('');

	const [stability, setStability] = useState(0.1);
	const [similarityBoost, setSimilarityBoost] = useState(0.3);
	const [style, setStyle] = useState(0.2);
	const [useSpeakerBoost, setUseSpeakerBoost] = useState(false);

	useEffect(() => {
		if (fetchedAgent) {
			const isActiveAgent = fetchedAgent.active === true ? 'True' : 'False';
			setActive(isActiveAgent || 'False');
			setName(fetchedAgent.name || '');
			setPhoneNumber(fetchedAgent.phone_number || '');
			setGreeting(fetchedAgent.greeting || '');
			setHangupMessage(fetchedAgent.hangup_message || '');
			setInstructions(fetchedAgent.instructions || '');
			setLanguage(fetchedAgent.language || '');
			setDirection(fetchedAgent.direction || '');
			setSensitivity(fetchedAgent.sensitivity || '');
			setInterruptSecurity(fetchedAgent.interrupt_security || 0.1);
			setResponseSpeed(fetchedAgent.responsiveness || 0.1);
			setAiCreativity(fetchedAgent.creativity || false);
			setVoiceAgent(fetchedAgent.voice || '');
			setTimeZone(fetchedAgent.timezone || '');
			setScenarioStart(fetchedAgent.scenario_start || false);
			setQualityDisclaimer(fetchedAgent.quality_disclaimer || false);
			setPostCallAnalysis(fetchedAgent.post_call_analysis || false);
			setStrictMode(fetchedAgent.strict_mode || false);
			setEmailTranscript(fetchedAgent.email_transcript || false);
			setExperimentalTranscription(
				fetchedAgent.experimental_transcription || false
			);
			setKeyPhrases(fetchedAgent.key_phrases || '');
			setAutoDeleteTranscripts(fetchedAgent.auto_delete_transcripts || false);
			setAgentType(fetchedAgent.voice_type || '');
		}
	}, [fetchedAgent]);

	const handleSaveAgent = async () => {
		const values = {
			name,
			phone_number: phoneNumber,
			greeting,
			hangup_message: hangupMessage,
			instructions,
			language,
			interrupt_security: Number(interruptSecurity),
			responsiveness: Number(responseSpeed),
			creativity: Number(aiCreativity),
			timezone: timeZone,
			scenario_start: scenarioStart,
			quality_disclaimer: qualityDisclaimer,
			post_call_analysis: postCallAnalysis,
			strict_mode: strictMode,
			email_transcript: emailTranscript,
			experimental_transcription: experimentalTranscription,
			key_phrases: keyPhrases,
			auto_delete_transcripts: autoDeleteTranscripts,
			active,
			direction,
			sensitivity: Number(sensitivity),
			voice: voiceAgent.toString(),
			voice_type: agentType,
		};
		onSave(values);
	};

	const handlePlayPauseAudio = (agent, type) => {
		// If the same audio is clicked, toggle play/pause
		setAgentType(type);
		if (currentPlaying === agent.name) {
			if (isPlaying) {
				audioInstance.pause();
				setIsPlaying(false);
			} else {
				audioInstance.play();
				setIsPlaying(true);
			}
		} else {
			// If there's an audio currently playing, pause it
			if (audioInstance) {
				audioInstance.pause();
				setCurrentPlaying(null);
				setIsPlaying(false);
			}

			setIsLoading(true);
			setVoiceAgent(agent.id.toString());

			const audio = new Audio(agent.sample);

			audio.onplay = () => {
				setIsLoading(false);
				setCurrentPlaying(agent.name);
				setIsPlaying(true);
			};

			audio.onended = () => {
				setCurrentPlaying(null);
				setIsPlaying(false);
			};

			audio.onerror = () => {
				setIsLoading(false);
				setCurrentPlaying(null);
				setIsPlaying(false);
				console.error('Failed to play the audio.');
			};

			audio.play();
			setAudioInstance(audio); // Save the currently playing audio instance
		}
	};

	const handleCloneVoice = async () => {
		setOpenModal(false);

		const voiceData = {
			voice_type: voiceType,
			voice_name: voiceName,
			voice_description: voiceDescription,
			voice_id: voiceId,
			stability,
			similarity_boost: similarityBoost,
			style,
			use_speaker_boost: useSpeakerBoost,
		};

		try {
			const token = localStorage.getItem('accessToken'); // Retrieve the token
			const response = await fetch(
				`${process.env.REACT_APP_FLASK_APP_URL}/api/voices`, {
					method: 'POST',
					mode: 'cors',
					headers: {
						'Content-Type': 'application/json',
						Authorization: `Bearer ${token}`, // Add token in the Authorization header
					},
					body: JSON.stringify(voiceData),
				});

			if (!response.ok) {
				throw new Error('Failed to clone voice');
			}

			if (!response.ok) throw Error('Error Message');
			await response.json();
			return Promise.resolve();
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div>
			<Helmet>
				<title>{brand.name} - Blank Page</title>
				<meta name='description' content={brand.desc} />
			</Helmet>
			<Papper>
				<Box sx={{ width: '100%' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={5}>
							<p style={{ fontSize: '24px', fontWeight: 600 }}>Profile</p>
							<p style={{ fontSize: '14px', fontWeight: 400 }}>
								Customize your agent’s name and greeting messages
							</p>
						</Grid>
						<Grid item xs={7}>
							<Grid container rowSpacing={1}>
								<Grid item xs={12}>
									<p style={{ fontSize: '16px', fontWeight: 500 }}>Name</p>
									<TextField
										value={name}
										onChange={(e) => setName(e.target.value)}
										fullWidth
										sx={{
											'& .MuiOutlinedInput-root': { borderRadius: '12px' },
										}}
									/>
									<p style={{ fontSize: '16px', fontWeight: 500 }}>Active</p>
									<Select
										inputProps={{ 'aria-label': 'Without label' }}
										value={active}
										onChange={(e) => setActive(e.target.value)}
										fullWidth
									>
										<MenuItem value={'True'}>True</MenuItem>
										<MenuItem value={'False'}>False</MenuItem>
									</Select>
									<p style={{ fontSize: '16px', fontWeight: 500 }}>
										Phone Number
									</p>
									<TextField
										value={phoneNumber}
										onChange={(e) => setPhoneNumber(e.target.value)}
										fullWidth
										sx={{
											'& .MuiOutlinedInput-root': { borderRadius: '12px' },
										}}
									/>
									<p
										style={{
											fontSize: '16px',
											fontWeight: 500,
											marginTop: '10px',
										}}
									>
										Greeting
									</p>
									<TextField
										value={greeting}
										onChange={(e) => setGreeting(e.target.value)}
										fullWidth
										sx={{
											'& .MuiOutlinedInput-root': { borderRadius: '12px' },
										}}
									/>
									<p
										style={{
											fontSize: '16px',
											fontWeight: 500,
											marginTop: '10px',
										}}
									>
										Hang-up Message
									</p>
									<TextField
										value={hangupMessage}
										onChange={(e) => setHangupMessage(e.target.value)}
										fullWidth
										sx={{
											'& .MuiOutlinedInput-root': { borderRadius: '12px' },
										}}
									/>
								</Grid>
							</Grid>
						</Grid>
					</Grid>
				</Box>

				{/* Instructions */}
				<Box sx={{ width: '100%', marginTop: '80px' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={5}>
							<p style={{ fontSize: '24px', fontWeight: 600 }}>Instructions</p>
						</Grid>
						<Grid item xs={7}>
							<Grid container rowSpacing={1}>
								<Grid item xs={12}>
									<TextField
										value={instructions}
										onChange={(e) => setInstructions(e.target.value)}
										multiline
										rows={4}
										placeholder='You are a cheerful helpful assistant'
										fullWidth
										sx={{
											'& .MuiOutlinedInput-root': { borderRadius: '12px' },
										}}
									/>
								</Grid>
							</Grid>
						</Grid>
					</Grid>
				</Box>

				{/* Language and Voice Options */}

				<Box sx={{ width: '100%', marginTop: '80px' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={12}>
							<p
								style={{
									fontFamily: 'Inter',
									fontSize: '24px',
									fontWeight: 600,
									lineHeight: '29.05px',
									textAlign: 'left',
									marginBottom: '5px',
								}}
							>
								Profile
							</p>
							<FormControl fullWidth>
								<p style={{ fontSize: '14px', fontWeight: 400 }}>
									Choose Language
								</p>
								<Select
									inputProps={{ 'aria-label': 'Without label' }}
									value={language || 'english generic'} // Set default value to 'english generic'
									onChange={(e) => setLanguage(e.target.value)}
									fullWidth
								>
									<MenuItem value={'multi'}>Auto-detect language</MenuItem>
									<MenuItem value={'bulgarian'}>Bulgarian</MenuItem>
									<MenuItem value={'catalan'}>Catalan</MenuItem>
									<MenuItem value={'chinese (simplified)'}>Chinese (Simplified)</MenuItem>
									<MenuItem value={'chinese (traditional)'}>Chinese (Traditional)</MenuItem>
									<MenuItem value={'cantonese'}>Cantonese</MenuItem>
									<MenuItem value={'czech'}>Czech</MenuItem>
									<MenuItem value={'danish'}>Danish</MenuItem>
									<MenuItem value={'dutch'}>Dutch</MenuItem>
									<MenuItem value={'english generic'}>English Generic</MenuItem>
									<MenuItem value={'english (us)'}>English (US)</MenuItem>
									<MenuItem value={'english (uk)'}>English (UK)</MenuItem>
									<MenuItem value={'english (australia)'}>English (Australia)</MenuItem>
									<MenuItem value={'english (india)'}>English (India)</MenuItem>
									<MenuItem value={'english (new zealand)'}>English (New Zealand)</MenuItem>
									<MenuItem value={'english (south africa)'}>English (South Africa)</MenuItem>
									<MenuItem value={'english (ireland)'}>English (Ireland)</MenuItem>
									<MenuItem value={'estonian'}>Estonian</MenuItem>
									<MenuItem value={'finnish'}>Finnish</MenuItem>
									<MenuItem value={'flemish'}>Flemish</MenuItem>
									<MenuItem value={'french'}>French</MenuItem>
									<MenuItem value={'french (canada)'}>French (Canada)</MenuItem>
									<MenuItem value={'german'}>German</MenuItem>
									<MenuItem value={'swiss german'}>Swiss German</MenuItem>
									<MenuItem value={'greek'}>Greek</MenuItem>
									<MenuItem value={'hindi'}>Hindi</MenuItem>
									<MenuItem value={'hungarian'}>Hungarian</MenuItem>
									<MenuItem value={'indonesian'}>Indonesian</MenuItem>
									<MenuItem value={'italian'}>Italian</MenuItem>
									<MenuItem value={'japanese'}>Japanese</MenuItem>
									<MenuItem value={'korean'}>Korean</MenuItem>
									<MenuItem value={'latvian'}>Latvian</MenuItem>
									<MenuItem value={'lithuanian'}>Lithuanian</MenuItem>
									<MenuItem value={'malay'}>Malay</MenuItem>
									<MenuItem value={'multilingual (spanish + english)'}>Multilingual (Spanish + English)</MenuItem>
									<MenuItem value={'norwegian'}>Norwegian</MenuItem>
									<MenuItem value={'polish'}>Polish</MenuItem>
									<MenuItem value={'portuguese'}>Portuguese</MenuItem>
									<MenuItem value={'portuguese (brazil)'}>Portuguese (Brazil)</MenuItem>
									<MenuItem value={'romanian'}>Romanian</MenuItem>
									<MenuItem value={'russian'}>Russian</MenuItem>
									<MenuItem value={'slovak'}>Slovak</MenuItem>
									<MenuItem value={'spanish'}>Spanish</MenuItem>
									<MenuItem value={'spanish (latin america)'}>Spanish (Latin America)</MenuItem>
									<MenuItem value={'swedish'}>Swedish</MenuItem>
									<MenuItem value={'thai'}>Thai</MenuItem>
									<MenuItem value={'turkish'}>Turkish</MenuItem>
									<MenuItem value={'ukrainian'}>Ukrainian</MenuItem>
									<MenuItem value={'vietnamese'}>Vietnamese</MenuItem>
								</Select>
							</FormControl>

							<Grid
								container
								rowSpacing={1}
								columnSpacing={{ xs: 1, sm: 2, md: 3 }}
								style={{ marginTop: '30px' }}
							>
								<Grid container direction="row" item xs={9}>
									<h2>Premium Voices</h2>
									<Swiper
										modules={[Navigation, Pagination, Scrollbar, A11y]}
										spaceBetween={50}
										slidesPerView={3}
										onSlideChange={() => console.log('slide change')}
										onSwiper={(swiper) => console.log(swiper)}
										navigation
										pagination={{ clickable: true }}
										scrollbar={{ draggable: true }}
									>
										{openAIRealtimeVoiceConfigs.map((agent) => (
											<SwiperSlide key={agent.name}>
												<div
													onClick={() => handlePlayPauseAudio(agent, 'openai')}
													className={
														voiceAgent === agent.id.toString() ? 'activeVoiceAgent' : ''
													}
													style={{
														cursor: 'pointer',
														padding: '10px',
														transition: '.3s ease all',
														borderRadius: '8px',
														border:
															voiceAgent === agent.id.toString()
																? '1px solid blue'
																: '1px solid transparent',
														display: 'flex',
														flexDirection: 'column',
														alignItems: 'center',
														justifyContent: 'center',
														width: '135px',
														height: '210px',
														textAlign: 'center',
													}}
												>
													<img
														src='https://mir-s3-cdn-cf.behance.net/project_modules/hd/d95c1f148207527.62d1246c25004.jpg'
														style={{
															width: '75px',
															height: '75px',
															borderRadius: '50px',
														}}
														alt={`${agent.name} avatar`}
													/>
													<p style={{ height: '40px' }}>{agent.name}</p>
													<div
														style={{
															height: '40px',
															width: '40px',
															borderRadius: '50px',
															backgroundColor: '#2196F34D',
															display: 'flex',
															justifyContent: 'center',
															alignItems: 'center',
															position: 'relative',


														}}
													>
														{isLoading && voiceAgent === agent.id.toString() ? (
															<CircularProgress
																size={20}
																style={{ position: 'absolute' }}
															/>
														) : currentPlaying === agent.id && isPlaying ? (
															<PauseIcon style={{ color: '#2196F3' }} />
														) : (
															<PlayArrowIcon style={{ color: '#2196F3' }} />
														)}
													</div>
													<div
														style={{
															marginTop: '8px',
															height: '4px',
															width: '100%',
															backgroundColor: '#2196F3',
															animation: 'loading 1.5s linear infinite',
															opacity:
																currentPlaying === agent.name ? '1' : '0',
														}}
													/>
												</div>
											</SwiperSlide>
										))}
									</Swiper>
								</Grid>
							</Grid>
						</Grid>
					</Grid>
				</Box>

				<Box sx={{ width: '100%', marginTop: '80px' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={12}>
							<h2>Standard Voices</h2>
						</Grid>
					</Grid>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
						style={{ marginTop: '30px' }}
					>
						<Grid item xs={9}>
							<Swiper
								modules={[Navigation, Pagination, Scrollbar, A11y]}
								spaceBetween={50}
								slidesPerView={3}
								onSlideChange={() => console.log('slide change')}
								onSwiper={(swiper) => console.log(swiper)}
								navigation
								pagination={{ clickable: true }}
								scrollbar={{ draggable: true }}
							>
								{elevenLabsVoices.map((agent) => (
									<SwiperSlide key={agent.name}>
										<div
											onClick={() => handlePlayPauseAudio(agent, 'elevenlabs')}
											className={
												voiceAgent === agent.id ? 'activeVoiceAgent' : ''
											}
											style={{
												cursor: 'pointer',
												padding: '10px',
												transition: '.3s ease all',
												borderRadius: '8px',
												border:
													voiceAgent === agent.id
														? '1px solid blue'
														: '1px solid transparent',
												display: 'flex',
												flexDirection: 'column',
												alignItems: 'center',
												justifyContent: 'center',
												width: '135px',
												height: '210px',
												textAlign: 'center',
											}}
										>
											<img
												src='https://mir-s3-cdn-cf.behance.net/project_modules/hd/d95c1f148207527.62d1246c25004.jpg'
												style={{
													width: '75px',
													height: '75px',
													borderRadius: '50px',
												}}
												alt={`${agent.name} avatar`}
											/>
											<p style={{ height: '40px' }}>{agent.name}</p>
											<div
												style={{
													height: '40px',
													width: '40px',
													borderRadius: '50px',
													backgroundColor: '#2196F34D',
													display: 'flex',
													justifyContent: 'center',
													alignItems: 'center',
													position: 'relative',
												}}
											>
												{isLoading && voiceAgent === agent.id ? (
													<CircularProgress
														size={20}
														style={{ position: 'absolute' }}
													/>
												) : currentPlaying === agent.id && isPlaying ? (
													<PauseIcon style={{ color: '#2196F3' }} />
												) : (
													<PlayArrowIcon style={{ color: '#2196F3' }} />
												)}
											</div>
											<div
												style={{
													marginTop: '8px',
													height: '4px',
													width: '100%',
													backgroundColor: '#2196F3',
													animation: 'loading 1.5s linear infinite',
													opacity:
														currentPlaying === agent.name ? '1' : '0',
												}}
											/>
										</div>
									</SwiperSlide>
								))}
							</Swiper>
						</Grid>
					</Grid>
				</Box>
				<Box sx={{ width: '100%', marginTop: '80px' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={12}>
							<h2>Custom Voices</h2>
						</Grid>
					</Grid>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
						style={{ marginTop: '30px' }}
					>
						<Grid item xs={9} container direction="row">
							<Swiper
								modules={[Navigation, Pagination, Scrollbar, A11y]}
								spaceBetween={50}
								slidesPerView={3}
								onSlideChange={() => console.log('slide change')}
								onSwiper={(swiper) => console.log(swiper)}
								navigation
								pagination={{ clickable: true }}
								scrollbar={{ draggable: true }}
							>
								{fetchedVoices && fetchedVoices.map((agent) => (
									<SwiperSlide key={agent.name}>
										<div
											onClick={() => handlePlayPauseAudio(agent, 'custom')}
											className={
												voiceAgent === agent.id.toString() ? 'activeVoiceAgent' : ''
											}
											style={{
												cursor: 'pointer',
												padding: '10px',
												transition: '.3s ease all',
												borderRadius: '8px',
												border:
													voiceAgent === agent.id.toString()
														? '1px solid blue'
														: '1px solid transparent',
												display: 'flex',
												flexDirection: 'column',
												alignItems: 'center',
												justifyContent: 'center',
												width: '135px',
												height: '210px',
												textAlign: 'center',
											}}
										>
											<img
												src='https://mir-s3-cdn-cf.behance.net/project_modules/hd/d95c1f148207527.62d1246c25004.jpg'
												style={{
													width: '75px',
													height: '75px',
													borderRadius: '50px',
												}}
												alt={`${agent.voice_name} avatar`}
											/>
											<p style={{ height: '40px' }}>{agent.voice_name}</p>
											<div
												style={{
													height: '40px',
													width: '40px',
													borderRadius: '50px',
													backgroundColor: '#2196F34D',
													display: 'flex',
													justifyContent: 'center',
													alignItems: 'center',
													position: 'relative',
												}}
											>
												{isLoading && voiceAgent === agent.voice_id ? (
													<CircularProgress
														size={20}
														style={{ position: 'absolute' }}
													/>
												) : currentPlaying === agent.id.toString() && isPlaying ? (
													<PauseIcon style={{ color: '#2196F3' }} />
												) : (
													<PlayArrowIcon style={{ color: '#2196F3' }} />
												)}
											</div>
											<div
												style={{
													marginTop: '8px',
													height: '4px',
													width: '100%',
													backgroundColor: '#2196F3',
													animation: 'loading 1.5s linear infinite',
													opacity:
														currentPlaying === agent.voice_name ? '1' : '0',
												}}
											/>
										</div>
									</SwiperSlide>
								))}
							</Swiper>
						</Grid>
						<Grid item xs={1}>
							<div
								style={{
									display: 'flex',
									justifyContent: 'center',
									alignItems: 'center',
								}}
							>
								<p style={{ textAlign: 'center', marginTop: '100%' }}>Or</p>
							</div>
						</Grid>
						<Grid item xs={2}>
							<Card style={{ border: '1px solid #3F51B5' }}>
								<div
									style={{
										display: 'flex',
										justifyContent: 'center',
										alignItems: 'center',
										padding: '25px 0px',
									}}
								>
									<div style={{ marginTop: '10px' }}>
										<div
											style={{
												margin: 'auto',
												height: '40px',
												width: '40px',
												borderRadius: '50px',
												backgroundColor: '#3F51B5',
												display: 'flex',
												justifyContent: 'center',
												alignItems: 'center',
											}}
										>
											<p style={{ color: '#fff', marginTop: '12px' }}>OP</p>
										</div>
										<p
											style={{
												fontSize: '20px',
												fontWeight: 400,
												color: '#3F51B5',
												marginTop: '10px',
												cursor: 'pointer',
											}}
											onClick={() => setOpenModal(true)}
										>
											Clone a voice
										</p>
										<Modal
											open={openModal}
											onClose={() => setOpenModal(false)}
											aria-labelledby="modal-modal-title"
											aria-describedby="modal-modal-description"
										>
											<Box sx={{ ...modalStyle }}>
												<h2 id="modal-modal-title">Clone a Voice</h2>
												<FormControl fullWidth margin="normal">
													<p style={{ fontSize: '14px', fontWeight: 400 }}>
														Voice Type
													</p>
													<Select
														inputProps={{ 'aria-label': 'Without label' }}
														value={voiceType}
														onChange={(e) => setVoiceType(e.target.value)}
														fullWidth
													>
														<MenuItem value={'elevenlabs'}>ElevenLabs</MenuItem>
														<MenuItem value={'playht'}>PlayHT</MenuItem>
													</Select>
												</FormControl>
												<TextField
													fullWidth
													label="Voice Name"
													variant="outlined"
													margin="normal"
													value={voiceName}
													onChange={(e) => setVoiceName(e.target.value)}
												/>
												<TextField
													fullWidth
													label="Voice Description"
													variant="outlined"
													margin="normal"
													value={voiceDescription}
													onChange={(e) => setVoiceDescription(e.target.value)}
												/>
												<TextField
													fullWidth
													label="Voice ID"
													variant="outlined"
													margin="normal"
													value={voiceId}
													onChange={(e) => setVoiceId(e.target.value)}
												/>
												<TextField
													fullWidth
													label="Stability"
													variant="outlined"
													margin="normal"
													value={stability}
													onChange={(e) => setStability(e.target.value)}
												/>
												<TextField
													fullWidth
													label="Similarity Boost"
													variant="outlined"
													margin="normal"
													value={similarityBoost}
													onChange={(e) => setSimilarityBoost(e.target.value)}
												/>
												<TextField
													fullWidth
													label="Style"
													variant="outlined"
													margin="normal"
													value={style}
													onChange={(e) => setStyle(e.target.value)}
												/>
												<FormControlLabel
													control={
														<Switch
															checked={useSpeakerBoost}
															onChange={(e) => setUseSpeakerBoost(e.target.checked)}
														/>
													}
													label="Use Speaker Boost"
												/>
												<Button
													variant="contained"
													color="primary"
													onClick={handleCloneVoice}
												>
													Submit
												</Button>
											</Box>
										</Modal>
									</div>
								</div>
							</Card>
						</Grid>
					</Grid>
				</Box>
				<Box sx={{ width: '100%', marginTop: '80px' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={12}>
							<p
								style={{
									fontFamily: 'Inter',
									fontSize: '24px',
									fontWeight: 600,
									lineHeight: '29.05px',
									textAlign: 'left',
									marginBottom: '5px',
								}}
							>
								Voice Options
							</p>
						</Grid>

						<Grid item xs={4} style={{ marginTop: '20px' }}>
							<div style={{ display: 'flex', alignItems: 'center' }}>
								<p
									style={{
										fontFamily: 'Inter',
										fontSize: '14px',
										fontWeight: 400,
										lineHeight: '16.05px',
										textAlign: 'left',
										marginBottom: '5px',
										marginRight: '5px',
									}}
								>
									Interrupt Sensitivity
								</p>
								<Tooltip title="How long to talk before interrupting">
									<InfoIcon style={{ fontSize: '16px', cursor: 'pointer' }} />
								</Tooltip>
							</div>

							<div
								style={{
									display: 'flex',
									alignItems: 'center',
									marginTop: '15px',
								}}
							>
								<p
									style={{
										marginTop: '10px',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									Low
								</p>
								<Switch />
								<p
									style={{
										marginTop: '10px',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									High
								</p>
							</div>
							<div>
								<p
									style={{
										textAlign: 'center',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									Or
								</p>
								{/* <Sliderbar /> */}
								<FormControl fullWidth>
									<Select
										inputProps={{ 'aria-label': 'Without label' }}
										value={interruptSecurity}
										onChange={(e) => setInterruptSecurity(e.target.value)}
										fullWidth
									>
										{responseOptions.map((responseOption) => (
											<MenuItem value={responseOption}>
												{responseOption}
											</MenuItem>
										))}
									</Select>
								</FormControl>
							</div>
						</Grid>

						<Grid item xs={4} style={{ marginTop: '20px' }}>
							<Tooltip title="Turn Detection Silence Duration">
								<div style={{ display: 'flex', alignItems: 'center' }}>
									<p
										style={{
											fontFamily: 'Inter',
											fontSize: '14px',
											fontWeight: 400,
											lineHeight: '16.05px',
											textAlign: 'left',
											marginBottom: '0',
											marginRight: '5px',
										}}
									>
										Silence Duration
									</p>
									<InfoIcon style={{ fontSize: '16px' }} />
								</div>
							</Tooltip>

							<div
								style={{
									display: 'flex',
									alignItems: 'center',
									marginTop: '15px',
								}}
							>
								<p
									style={{
										marginTop: '10px',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									Sensitive
								</p>
								<Switch />
								<p
									style={{
										marginTop: '10px',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									Auto
								</p>
							</div>
							<div>
								<p
									style={{
										textAlign: 'center',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									Or
								</p>
								{/* <Sliderbar value={responseSpeed} onChange={setResponseSpeed} /> */}
								<FormControl fullWidth>
									<Select
										inputProps={{ 'aria-label': 'Without label' }}
										value={responseSpeed}
										onChange={(e) => setResponseSpeed(e.target.value)}
										fullWidth
									>
										{responseOptions.map((responseOption) => (
											<MenuItem value={responseOption}>
												{responseOption}
											</MenuItem>
										))}
									</Select>
								</FormControl>
							</div>
						</Grid>

						<Grid item xs={4} style={{ marginTop: '20px' }}>
							<div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
								<p
									style={{
										fontFamily: 'Inter',
										fontSize: '14px',
										fontWeight: 400,
										lineHeight: '16.05px',
										textAlign: 'left',
										margin: 0,
									}}
								>
									AI Creativity
								</p>
								<Tooltip title="Temperature for model" placement="right">
									<InfoIcon style={{ marginLeft: '5px', fontSize: '16px', cursor: 'pointer' }} />
								</Tooltip>
							</div>

							<div
								style={{
									// display: "flex",
									alignItems: 'center',
									marginTop: '15px',
									display: 'none',
								}}
							>
								<p
									style={{
										marginTop: '10px',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									Low
								</p>
								<Switch />
								<p
									style={{
										marginTop: '10px',
										fontSize: '14px',
										fontweight: 400,
									}}
								>
									High
								</p>
							</div>
							<div style={{ marginTop: '30px' }}>
								{/* <Sliderbar /> */}
								<FormControl fullWidth>
									<p style={{ fontSize: '14px', fontWeight: 400 }}>
										Creativity
									</p>
									<Select
										inputProps={{ 'aria-label': 'Without label' }}
										value={aiCreativity}
										onChange={(e) => setAiCreativity(e.target.value)}
										fullWidth
									>
										{creativityOptions.map((creativityOption) => (
											<MenuItem value={creativityOption}>
												{creativityOption}
											</MenuItem>
										))}
									</Select>
								</FormControl>
							</div>
						</Grid>
					</Grid>
				</Box>

				<Box sx={{ width: '100%', marginTop: '80px' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={5}>
							<FormControl fullWidth>
								<p style={{ fontSize: '14px', fontWeight: 400 }}>Direction</p>
								<Select
									inputProps={{ 'aria-label': 'Without label' }}
									value={direction}
									onChange={(e) => setDirection(e.target.value)}
									fullWidth
								>
									{directionOptions.map((direction) => (
										<MenuItem value={direction}>{direction}</MenuItem>
									))}
								</Select>
							</FormControl>
						</Grid>
						<Grid item xs={5}>
							<FormControl fullWidth>
								<div style={{ display: 'flex', alignItems: 'center' }}>
									<p style={{ fontSize: '14px', fontWeight: 400, marginBottom: '0' }}>Audio Threshold</p>
									<Tooltip title="Minimum volume to trigger response">
										<InfoIcon style={{ fontSize: '16px', cursor: 'pointer', marginLeft: '5px' }} />
									</Tooltip>
								</div>
								<Select
									inputProps={{ 'aria-label': 'Without label' }}
									value={sensitivity}
									onChange={(e) => setSensitivity(e.target.value)}
									fullWidth
								>
									{sensitivityOptions.map((sensitivy) => (
										<MenuItem value={sensitivy}>{sensitivy}</MenuItem>
									))}
								</Select>
							</FormControl>
						</Grid>
					</Grid>
				</Box>

				{/* <Box sx={{ width: '100%', marginTop: '80px' }}>
					<Grid
						container
						rowSpacing={1}
						columnSpacing={{ xs: 1, sm: 2, md: 3 }}
					>
						<Grid item xs={5}>
							<p
								style={{
									fontFamily: 'Inter',
									fontSize: '24px',
									fontWeight: 600,
									lineHeight: '29.05px',
									textAlign: 'left',
									marginBottom: '5px',
								}}
							>
								Advance
							</p>
							<p style={{ fontSize: '14px', fontWeight: 400 }}>
								Advance agent settings
							</p>
						</Grid>
						<Grid item xs={7}>
							<Grid
								container
								rowSpacing={1}
								// columnSpacing={{ xs: 1, sm: 2, md: 3 }}
							>
								<Grid item xs={12}>
									<p style={{ fontSize: '16px', fontWeight: 500 }}>Time Zone</p>
									<Select
										inputProps={{ 'aria-label': 'Without label' }}
										fullWidth
									>
										<MenuItem value={10}>English</MenuItem>
										<MenuItem value={20}>Urdu</MenuItem>
										<MenuItem value={30}>Arabic</MenuItem>
									</Select>

									<div style={{ display: 'flex', alignItems: 'center' }}>
										<Switch />
										<p style={{ marginTop: '10px' }}>
											Start call with a scenario (skip greetings).
										</p>
									</div>

									<div style={{ display: 'flex', alignItems: 'center' }}>
										<Switch />
										<p style={{ marginTop: '10px' }}>
											Play ”this maybe transcribed for quality and tanning
											purpose “ Declaimer before each call.
										</p>
									</div>
									<div style={{ display: 'flex', alignItems: 'center' }}>
										<Switch />
										<p style={{ marginTop: '10px' }}>
											Enable post call analysis to get call summaries enabled
											(Recommended)
										</p>
									</div>
									<div style={{ display: 'flex', alignItems: 'center' }}>
										<Switch />
										<p style={{ marginTop: '10px' }}>
											Strict mode (Recommended)
										</p>
									</div>
									<div style={{ display: 'flex', alignItems: 'center' }}>
										<Switch />
										<p style={{ marginTop: '10px' }}>
											Email transcript with summary after call
										</p>
									</div>
									<div style={{ display: 'flex', alignItems: 'center' }}>
										<Switch />
										<p style={{ marginTop: '10px' }}>
											Enable experimental transcription engine
										</p>
									</div>

									<p style={{ fontSize: '16px', fontWeight: 500 }}>
										Transcription Language
									</p>
									<Select
										inputProps={{ 'aria-label': 'Without label' }}
										fullWidth
									>
										<MenuItem value={10}>English</MenuItem>
										<MenuItem value={20}>Urdu</MenuItem>
										<MenuItem value={30}>Arabic</MenuItem>
									</Select>

									<p
										style={{
											fontSize: '16px',
											fontWeight: 500,
											marginTop: '7px',
										}}
									>
										Key Phrases
									</p>
									<Select
										inputProps={{ 'aria-label': 'Without label' }}
										fullWidth
									>
										<MenuItem value={10}>English</MenuItem>
										<MenuItem value={20}>Urdu</MenuItem>
										<MenuItem value={30}>Arabic</MenuItem>
									</Select>

									<div style={{ display: 'flex', alignItems: 'center' }}>
										<Switch />
										<p style={{ marginTop: '10px' }}>
											Automatically delete call transcripts
										</p>
									</div>
								</Grid>
							</Grid>
						</Grid>
					</Grid>
				</Box> */}

				<Button onClick={handleSaveAgent}>
					{agentid !== 'creation' ? 'Save Agent' : 'Create Agent'}
				</Button>
			</Papper>
		</div>
	);
}

export default AgentCreation;
