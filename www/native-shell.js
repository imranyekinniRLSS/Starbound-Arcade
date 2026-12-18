const isNativeApp = Boolean(
    window.androidBridge
    || window.webkit?.messageHandlers?.bridge
    || window.Capacitor?.isNativePlatform?.()
);

if (isNativeApp) {
    document.documentElement.classList.add("native-app");
    document.querySelectorAll(
        'link[rel="manifest"], link[rel="icon"], meta[name="theme-color"], meta[name="google-adsense-account"], script[data-website-only-src], [data-fullscreen-target]'
    ).forEach((element) => element.remove());
    document.querySelectorAll("#google-sign-in").forEach((button) => {
        button.hidden = true;
    });
} else {
    document.querySelectorAll("script[data-website-only-src]").forEach((placeholder) => {
        const script = document.createElement("script");
        script.async = true;
        script.src = placeholder.dataset.websiteOnlySrc;
        script.crossOrigin = "anonymous";
        placeholder.replaceWith(script);
    });
}
