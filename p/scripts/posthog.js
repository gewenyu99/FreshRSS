// @license magnet:?xt=urn:btih:0b31508aeb0634b347b8270c7bee4d411b5d4109&dn=agpl-3.0
'use strict';

(function initPostHog(script) {
	const token = script.dataset.posthogToken;
	const host = script.dataset.posthogHost;
	const distinctId = script.dataset.posthogDistinctId;
	if (!token || !host) return;

	const posthog = window.posthog = window.posthog || [];
	if (posthog.__SV) return;

	posthog.__SV = 1;
	posthog._i = [];
	posthog.init = function (projectToken, config, name) {
		const instance = name ? posthog[name] = [] : posthog;
		const methods = 'capture identify setPersonProperties reset get_distinct_id get_session_id isFeatureEnabled getFeatureFlag onFeatureFlags'.split(' ');
		for (const method of methods) {
			instance[method] = function () {
				instance.push([method].concat(Array.prototype.slice.call(arguments)));
			};
		}
		posthog._i.push([projectToken, config, name]);
	};

	posthog.init(token, {
		api_host: host,
		defaults: '2026-05-30',
		capture_exceptions: {
			capture_unhandled_errors: true,
			capture_unhandled_rejections: true,
			capture_console_errors: false,
		},
	});

	if (distinctId) {
		posthog.identify(distinctId);
	}

	document.addEventListener('submit', function (event) {
		if (event.submitter && event.submitter.classList.contains('signout')) {
			posthog.reset();
			return;
		}

		const eventName = event.submitter?.dataset.posthogEvent || event.target.dataset.posthogEvent;
		if (eventName) {
			posthog.capture(eventName);
		}
	});

	const sdk = document.createElement('script');
	sdk.async = true;
	sdk.crossOrigin = 'anonymous';
	sdk.src = host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
	document.head.appendChild(sdk);
}(document.currentScript));
// @license-end
