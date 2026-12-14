package org.rafiq.quran;

import android.app.*;
import android.content.*;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import androidx.core.view.*;
import androidx.credentials.*;
import androidx.credentials.exceptions.GetCredentialException;
import com.google.android.libraries.identity.googleid.*;
import org.json.JSONObject;
import java.io.*;
import java.util.*;

public class MainActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/index.html";
    WebView web;
    ValueCallback<Uri[]> chooser;
    Exports exports;
    PermissionRequest camera;
    private void answerCamera() {
        if (camera == null) return;
        if (checkSelfPermission(android.Manifest.permission.CAMERA) == 0)
            camera.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
        else camera.deny();
        camera = null;
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        android.widget.FrameLayout frame = new android.widget.FrameLayout(this);
        frame.addView(web);
        setContentView(frame);
        ViewCompat.setOnApplyWindowInsetsListener(frame, (v, insets) -> {
            androidx.core.graphics.Insets i = insets.getInsets(WindowInsetsCompat.Type.systemBars()
                | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        web.setWebViewClient(new SiteClient(this));
        configureBrowser();
    }
    static class SiteClient extends WebViewClient {
        private final Context context;
        SiteClient(Context c) { context = c; }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!"appassets.androidplatform.net".equals(u.getHost())) return null;
                String p = u.getPath();
                if (p == null || p.contains("..") || p.contains("\\") || !p.startsWith("/")) return missing();
                String ext = p.substring(p.lastIndexOf('.') + 1);
                String mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                if (ext.equals("js")) mime = "text/javascript";
                if (ext.equals("woff2")) mime = "font/woff2";
                if (ext.equals("json")) mime = "application/json";
                try {
                    boolean emulator = context.getPackageName().endsWith(".emulator");
                    InputStream stream = emulator && p.equals("/js/sync-config.js")
                        ? context.getAssets().open("emulator-config.js") : context.getAssets().open("site" + p);
                    WebResourceResponse result = new WebResourceResponse(mime, "UTF-8", stream);
                    if (p.equals("/index.html")) result.setResponseHeaders(Collections.singletonMap(
                        "Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' https: blob:" + (emulator ? " http://127.0.0.1:8766" : "") + "; media-src 'self' blob: https:; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"));
                    return result;
                } catch (IOException e) { return missing(); }
            }
            private WebResourceResponse missing() {
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Missing", null, null);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri uri = r.getUrl();
                if (r.isForMainFrame() && HOME.equals(uri.buildUpon().fragment(null).build().toString())) return false;
                if (context instanceof Activity && r.hasGesture() && r.isForMainFrame() && "https".equals(uri.getScheme()))
                    try { context.startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (ActivityNotFoundException ignored) {}
                return true;
            }
    }
    private void configureBrowser() {
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest request) {
                if (camera != null || !"https://appassets.androidplatform.net/".equals(request.getOrigin().toString())
                    || !Arrays.asList(request.getResources()).contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE)) {
                    request.deny(); return;
                }
                camera = request;
                if (checkSelfPermission(android.Manifest.permission.CAMERA) == 0) answerCamera();
                else requestPermissions(new String[]{android.Manifest.permission.CAMERA}, 3);
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest request) {
                if (camera == request) camera = null;
            }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (chooser != null) chooser.onReceiveValue(null);
                chooser = cb;
                startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), 1);
                return true;
            }
        });
        exports = new Exports(this);
        web.addJavascriptInterface(exports, "RafiqFiles");
        web.addJavascriptInterface(new Phone(), "RafiqPhone");
        Playback.host = new java.lang.ref.WeakReference<>(this);
        if (Build.VERSION.SDK_INT >= 33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::back);
        web.loadUrl(HOME + pairing(getIntent()));
    }

    String pairing(Intent i) {
        Uri u = i.getData();
        if (u == null || !"https://devship-pro.github.io/rafiq/".equals(u.buildUpon().fragment(null).build().toString())) return "";
        String f = u.getFragment();
        return f != null && f.matches("/sync/[a-z2-9]{32}") ? "#" + f : "";
    }
    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        String link = pairing(i);
        if (!link.isEmpty()) web.evaluateJavascript("location.hash='" + link + "'", null);
    }
    @Override public void onBackPressed() { back(); }
    void back() {
        web.evaluateJavascript("window.phoneBack?.()", handled -> {
            if ("true".equals(handled)) return;
            if (web.canGoBack()) web.goBack(); else moveTaskToBack(true);
        });
    }
    @Override protected void onActivityResult(int request, int result, Intent intent) {
        super.onActivityResult(request, result, intent);
        if (request == 1 && chooser != null) {
            Uri u = result == RESULT_OK && intent != null ? intent.getData() : null;
            chooser.onReceiveValue(u != null && "content".equals(u.getScheme()) ? new Uri[]{u} : null);
            chooser = null;
        }
    }
    boolean allowed() {
        return Build.VERSION.SDK_INT < 33 || checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) == 0;
    }
    void permissionResult() {
        web.evaluateJavascript("window.phonePermission?.('" + (allowed() ? "granted" : "denied") + "')", null);
    }
    @Override public void onRequestPermissionsResult(int request, String[] names, int[] results) {
        super.onRequestPermissionsResult(request, names, results);
        if (request == 3) { answerCamera(); return; }
        permissionResult();
    }
    class Phone {
        @JavascriptInterface public void googleLogin(String client) {
            runOnUiThread(() -> {
                if (web.getUrl() == null || !web.getUrl().split("#")[0].equals(HOME)) return;
                try {
                    GetCredentialRequest request = new GetCredentialRequest.Builder()
                        .addCredentialOption(new GetSignInWithGoogleOption.Builder(client).build()).build();
                    CredentialManager.create(MainActivity.this).getCredentialAsync(MainActivity.this, request,
                        new CancellationSignal(), getMainExecutor(), new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                            public void onResult(GetCredentialResponse response) {
                                try {
                                    Credential credential = response.getCredential();
                                    if (!GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType()))
                                        throw new IllegalArgumentException();
                                    finishGoogle(GoogleIdTokenCredential.createFrom(credential.getData()).getIdToken(), "");
                                } catch (Exception e) { finishGoogle("", "token-format"); }
                            }
                            public void onError(GetCredentialException e) {
                                String reason = String.valueOf(e.getMessage()).toLowerCase(Locale.ROOT);
                                if (reason.contains("developer_error") || reason.contains("28444") ||
                                        reason.contains("not configured") || reason.contains("configuration") || reason.startsWith("10:"))
                                    finishGoogle("", "android-config");
                                else if (e instanceof androidx.credentials.exceptions.GetCredentialCancellationException)
                                    finishGoogle("", "cancel");
                                else if (e instanceof androidx.credentials.exceptions.NoCredentialException)
                                    finishGoogle("", "no-account");
                                else finishGoogle("", "credential");
                            }
                        });
                } catch (Exception e) { finishGoogle("", "credential"); }
            });
        }
        private void finishGoogle(String token, String error) {
            if (!isDestroyed() && web.getUrl() != null && web.getUrl().split("#")[0].equals(HOME))
                web.evaluateJavascript("window.rafiqGoogleResult?.(" + JSONObject.quote(token) + "," + JSONObject.quote(error) + ")", null);
        }
        @JavascriptInterface public void queueSync(boolean dirty) {
            SyncWorker.queue(getApplicationContext(), dirty);
        }
        @JavascriptInterface public void minimize() { runOnUiThread(() -> moveTaskToBack(true)); }
        @JavascriptInterface public boolean permitted() { return allowed(); }
        @JavascriptInterface public void ask() {
            runOnUiThread(() -> {
                if (!allowed()) requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, 2);
                else permissionResult();
            });
        }
        @JavascriptInterface public void remind(String title, String body) {
            if (!allowed()) return;
            NotificationManager nm = getSystemService(NotificationManager.class);
            nm.createNotificationChannel(new NotificationChannel("daily", title, NotificationManager.IMPORTANCE_DEFAULT));
            nm.notify(2, new Notification.Builder(MainActivity.this, "daily").setSmallIcon(R.drawable.star)
                .setContentTitle(title).setContentText(body).setAutoCancel(true)
                .setContentIntent(Playback.open(MainActivity.this)).build());
        }
        @JavascriptInterface public void theme(boolean light, String color) {
            runOnUiThread(() -> {
                WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), web);
                c.setAppearanceLightStatusBars(light);
                c.setAppearanceLightNavigationBars(light);
                if (color.matches("#[0-9a-fA-F]{6}")) getWindow().getDecorView().setBackgroundColor(Color.parseColor(color));
            });
        }
        @JavascriptInterface public void media(String title, String artist, String status, boolean queue) {
            runOnUiThread(() -> {
                Intent i = new Intent(MainActivity.this, Playback.class).putExtra("title", title)
                    .putExtra("artist", artist).putExtra("queue", queue).putExtra("status", status);
                if ("none".equals(status)) stopService(i);
                else if (Playback.active != null) Playback.active.update(i);
                else if ("playing".equals(status)) {
                    try { startForegroundService(i); } catch (IllegalStateException ignored) {}
                }
            });
        }
    }
    @Override protected void onDestroy() {
        if (Playback.host.get() == this) stopService(new Intent(this, Playback.class));
        exports.cancel();
        web.destroy();
        if (Playback.host.get() == this) Playback.host.clear();
        super.onDestroy();
    }
}
