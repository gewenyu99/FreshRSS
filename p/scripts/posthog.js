// @license magnet:?xt=urn:btih:0b31508aeb0634b347b8270c7bee4d411b5d4109&dn=agpl-3.0.txt AGPL-3.0
'use strict';

(function initializePostHog() {
	const vars = document.getElementById('jsonVars');
	const config = vars ? JSON.parse(vars.textContent).posthog : null;
	if (!config || !config.key || !config.host || !window.posthog || window.posthog.__freshrssInitialized) return;
	window.posthog.init(config.key, {
		api_host: config.host,
		capture_exceptions: true,
	});
	window.capturePosthog = function (event, properties) {
		window.posthog.capture(event, properties);
	};
	if (config.user && config.user.id) {
		const properties = {
			is_admin: config.user.is_admin,
		};
		if (config.user.email) properties.email = config.user.email;
		window.posthog.identify(config.user.id, properties);
	}
	document.addEventListener('submit', (event) => {
		const form = event.target;
		if (!(form instanceof HTMLFormElement)) return;
		if (config.logout_url && form.action === config.logout_url) {
			window.posthog.reset();
			return;
		}
		const eventName = form.dataset.posthogEvent;
		if (eventName) {
			window.capturePosthog(eventName);
		}
	});
	window.posthog.__freshrssInitialized = true;
})();
