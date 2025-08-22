/* eslint-disable no-tabs */
/* eslint-disable indent */
// // svelte.config.js
// import preprocess from "svelte-preprocess";
// import preprocessReact from "svelte-preprocess-react/preprocessReact";
//
// export default {
//   preprocess: preprocessReact({
// 	preprocess: preprocess({ sourceMap: true }),
//   }),
// };

// svelte.config.js
import preprocessReact from 'svelte-preprocess-react/preprocessReact';

export default {
	preprocess: preprocessReact(),
};
