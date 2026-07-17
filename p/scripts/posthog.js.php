<?php
header('Content-Type: application/javascript; charset=UTF-8');
header('Cache-Control: no-store, private');

$projectToken = POSTHOG_PROJECT_TOKEN;
$host = POSTHOG_HOST;
if ($projectToken === '' || $host === '') {
	return;
}
?>
(function (document, posthog, projectToken, host) {
	'use strict';

	if (posthog.__SV) {
		return;
	}
	window.posthog = posthog;
	posthog._i = [];
	posthog.init = function (token, config) {
		const script = document.createElement('script');
		script.async = true;
		script.src = config.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
		document.head.appendChild(script);
		['capture', 'identify', 'reset'].forEach(function (method) {
			posthog[method] = function () {
				posthog.push([method].concat(Array.prototype.slice.call(arguments)));
			};
		});
		posthog._i.push([token, config]);
	};
	posthog.__SV = 1;
	posthog.init(projectToken, {
		api_host: host,
		defaults: '2026-05-30',
		capture_exceptions: {
			capture_unhandled_errors: true,
			capture_unhandled_rejections: true,
			capture_console_errors: false,
		},
	});

	const posthogContext = JSON.parse(document.getElementById('jsonVars').textContent).posthog;
	if (posthogContext.distinct_id) {
		posthog.identify(posthogContext.distinct_id, { email: posthogContext.email });
	}
	document.addEventListener('click', function (event) {
		if (event.target.closest('.signout')) {
			posthog.reset();
		}
	});
}(document, window.posthog || [], <?= json_encode($projectToken, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>, <?= json_encode($host, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>));
