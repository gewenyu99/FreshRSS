// @license magnet:?xt=urn:btih:0b31508aeb0634b347b8270c7bee4d411b5d4109&dn=agpl-3.0.txt AGPL-3.0
'use strict';

(function initPostHog() {
	var configEl = document.getElementById('posthogConfig');
	if (!configEl) {
		return;
	}
	var config;
	try {
		config = JSON.parse(configEl.innerHTML);
	} catch (e) {
		return;
	}
	if (!config || !config.token) {
		return;
	}

	// PostHog snippet — initializes window.posthog stub and loads the SDK
	!(function (t, e) {
		var o, n, p, r;
		e.__SV ||
			((window.posthog = e),
			(e._i = []),
			(e.init = function (i, s, a) {
				function g(t, e) {
					var o = e.split('.');
					2 == o.length && ((t = t[o[0]]), (e = o[1]));
					t[e] = function () {
						t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
					};
				}
				(((p = t.createElement('script')).type = 'text/javascript'),
					(p.crossOrigin = 'anonymous'),
					(p.async = !0),
					(p.src =
						s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') +
						'/static/array.js'),
					(r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r));
				var u = e;
				for (
					void 0 !== a ? (u = e[a] = []) : (a = 'posthog'),
						u.people = u.people || [],
						u.toString = function (t) {
							var e = 'posthog';
							return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e;
						},
						u.people.toString = function () {
							return u.toString(1) + '.people (stub)';
						},
						o = 'init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug'.split(
							' '
						),
						n = 0;
					n < o.length;
					n++
				)
					g(u, o[n]);
				e._i.push([i, s, a]);
			}),
			(e.__SV = 1));
	})(document, window.posthog || []);

	posthog.init(config.token, {
		api_host: config.api_host,
		defaults: '2026-05-30',
	});

	if (config.user_id) {
		posthog.identify(config.user_id, {
			username: config.user_id,
		});
	}

	// Article read / unread — fired by FreshRSS after server confirms state change
	document.addEventListener('freshrss:entryStateChange', function (e) {
		var detail = e.detail || {};
		posthog.capture(detail.isRead ? 'article_read' : 'article_unread', {
			entry_id: detail.id,
		});
	});

	// Article favorited / unfavorited — delegate from stream bookmark button clicks
	document.addEventListener('click', function (e) {
		var bookmarkBtn = e.target.closest('.flux a.bookmark');
		if (bookmarkBtn) {
			var flux = bookmarkBtn.closest('.flux');
			var isFavorite = flux && flux.classList.contains('favorite');
			posthog.capture(isFavorite ? 'article_unfavorited' : 'article_favorited');
		}
	}, true);

	// Article shared — delegate from stream share action button clicks
	document.addEventListener('click', function (e) {
		var shareBtn = e.target.closest('.item.share [data-type]');
		if (shareBtn) {
			posthog.capture('article_shared', {
				share_type: shareBtn.dataset.type,
			});
		}
	});

	// Feed refresh triggered — actualize button click
	var actualize = document.getElementById('actualize');
	if (actualize) {
		actualize.addEventListener('click', function () {
			posthog.capture('feed_refresh_triggered');
		});
	}

	// User login submitted — crypto form submit (runs before server-side redirect)
	document.querySelectorAll('.crypto-form').forEach(function (form) {
		form.addEventListener('submit', function () {
			posthog.capture('user_login_submitted');
		}, { capture: true });
	});

	// User logged out — signout button click (before form post redirects)
	document.addEventListener('click', function (e) {
		var logoutBtn = e.target.closest('button.signout');
		if (logoutBtn) {
			posthog.capture('user_logged_out');
			posthog.reset();
		}
	});

	// Search performed — search form submit in the header
	var searchForm = document.querySelector('.header .search form');
	if (searchForm) {
		searchForm.addEventListener('submit', function () {
			var searchInput = searchForm.querySelector('input[name="search"]');
			if (searchInput && searchInput.value.trim()) {
				posthog.capture('search_performed');
			}
		});
	}

	// Feed subscription viewed — opening feed config dropdown in sidebar
	document.addEventListener('click', function (e) {
		var feedDropdownToggle = e.target.closest('#aside_feed .tree-folder-items > .feed .dropdown-toggle');
		if (feedDropdownToggle) {
			posthog.capture('feed_subscription_viewed');
		}
	});
}());

// @license-end
