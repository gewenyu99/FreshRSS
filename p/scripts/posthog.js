// @license magnet:?xt=urn:btih:0b0634aeb0634b347b8270c7bee4d411b5d4109&dn=agpl-3.0.txt AGPL-3.0
'use strict';

const posthogScript = document.currentScript;
const posthogParams = new URL(posthogScript.src, window.location.href).searchParams;
const posthogToken = posthogParams.get('token');
const posthogHost = posthogParams.get('host');
const posthogDistinctId = posthogParams.get('distinct_id');

if (posthogToken && posthogHost) {
	const posthogLoader = document.createElement('script');
	posthogLoader.src = posthogHost.replace('.i.posthog.com', '-assets.i.posthog.com').replace(/\/$/, '') + '/static/array.js';
	posthogLoader.async = true;
	posthogLoader.onload = () => {
		if (window.posthog) {
			window.posthog.init(posthogToken, {
				api_host: posthogHost,
				capture_exceptions: true,
			});
			if (posthogDistinctId) {
				window.posthog.identify(posthogDistinctId);
			}
		}
	};
	document.head.appendChild(posthogLoader);
}
