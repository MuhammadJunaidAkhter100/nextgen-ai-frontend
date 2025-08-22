/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React from 'react';
import { Editor, EditorState, convertToRaw } from 'draft-js';
import 'draft-js/dist/Draft.css';

export default function MyEditor() {
	const [editorState, setEditorState] = React.useState(() =>
		EditorState.createEmpty()
	);

	const handleChange = (value) => {
		setEditorState(value);
	};
	console.log(convertToRaw(editorState.getCurrentContent()));
	return (
		<div
			style={{
				border: '1px',
				borderColor: 'black',
				minHeight: '6em',
			}}
		>
			<Editor
				editorState={editorState}
				onChange={handleChange}
				placeholder='type something here'
			/>
		</div>
	);
}
