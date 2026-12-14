package org.rafiq.quran;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.webkit.*;
import androidx.work.*;
import java.util.concurrent.*;

// Reuse the same origin and IndexedDB, without copying credentials into WorkManager.
public final class SyncWorker extends Worker {
    private static final String JOB = "rafiq-upload";
    private final Handler main = new Handler(Looper.getMainLooper());
    private final CountDownLatch finished = new CountDownLatch(1);
    private WebView background;
    private volatile boolean ok;

    public SyncWorker(Context context, WorkerParameters params) { super(context, params); }

    static void queue(Context c, boolean dirty) {
        WorkManager manager = WorkManager.getInstance(c);
        if (!dirty) { manager.cancelUniqueWork(JOB); return; }
        Constraints network = new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build();
        OneTimeWorkRequest work = new OneTimeWorkRequest.Builder(SyncWorker.class)
            .setInitialDelay(20, TimeUnit.SECONDS).setConstraints(network).build();
        manager.enqueueUniqueWork(JOB, ExistingWorkPolicy.KEEP, work);
    }

    @JavascriptInterface public void done(boolean success) { ok = success; finished.countDown(); }

    private void runOnMain() {
        if (isStopped()) return;
        MainActivity a = Playback.host.get();
        if (a != null && !a.isDestroyed()) {
            a.web.evaluateJavascript("window.rafiqFlush?.()", null);
            // The foreground engine cancels this job when its commit succeeds.
            done(false);
            return;
        }
        Context c = getApplicationContext();
        background = new WebView(c);
        WebSettings s = background.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        background.setWebViewClient(new MainActivity.SiteClient(c));
        background.addJavascriptInterface(this,"Upload");
        background.loadUrl("https://appassets.androidplatform.net/worker.html");
    }

    @Override public Result doWork() {
        main.post(this::runOnMain);
        try { finished.await(50, TimeUnit.SECONDS); }
        catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        finally { main.post(() -> { if (background != null) background.destroy(); }); }
        return ok ? Result.success() : getRunAttemptCount() < 6 ? Result.retry() : Result.failure();
    }
}
