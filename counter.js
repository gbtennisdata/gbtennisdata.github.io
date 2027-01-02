<!-- <script src="https://cdn.counter.dev/script.js" data-id="87f606c6-4fa2-4f18-a9c8-ee96a17d85b1" data-utcoffset="0"></script>-->

// analytics.js

const ANALYTICS_STORAGE_KEY = "gbtennisdata_analytics_optout";

// Replace with your actual Counter.dev site ID
const COUNTER_SITE_ID = "87f606c6-4fa2-4f18-a9c8-ee96a17d85b1";

// Check whether analytics is enabled
function analyticsEnabled() {
    try {
        return localStorage.getItem(ANALYTICS_STORAGE_KEY) !== "true";
    } catch (error) {
        // If browser storage is unavailable, disable analytics
        return false;
    }
}

// Load Counter.dev only when analytics is enabled
function loadAnalytics() {

    if (!analyticsEnabled()) {
        return;
    }

    // Prevent loading the script twice
    if (document.getElementById("counter-analytics-script")) {
        return;
    }

    const script = document.createElement("script");

    script.id = "counter-analytics-script";
    script.src = "https://cdn.counter.dev/script.js";
    script.dataset.id = COUNTER_SITE_ID;
    script.async = true;

    document.head.appendChild(script);
}

// Update the footer controls
function updateAnalyticsFooter() {

    const status = document.getElementById("analytics-status");
    const button = document.getElementById("analytics-toggle");

    if (!status || !button) {
        return;
    }

    if (analyticsEnabled()) {
        status.textContent = "Enabled";
        button.textContent = "Opt out";
    } else {
        status.textContent = "Disabled";
        button.textContent = "Enable analytics";
    }
}

// Handle visitor preference
function toggleAnalytics() {

    const currentlyEnabled = analyticsEnabled();

    try {
        if (currentlyEnabled) {
            localStorage.setItem(ANALYTICS_STORAGE_KEY, "true");
        } else {
            localStorage.removeItem(ANALYTICS_STORAGE_KEY);
        }
    } catch (error) {
        console.error("Unable to save analytics preference:", error);
        return;
    }

    // Reload to apply the preference
    window.location.reload();
}

// Attach button handler using event delegation
document.addEventListener("click", event => {

    if (event.target.closest("#analytics-toggle")) {
        toggleAnalytics();
    }

});

// Make available to load-header.js
window.updateAnalyticsFooter = updateAnalyticsFooter;

// Start analytics if permitted
loadAnalytics();