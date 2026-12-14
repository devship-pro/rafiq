package org.rafiq.quran;

import android.content.*;
import android.net.Uri;
import android.provider.MediaStore.Downloads;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import androidx.core.content.FileProvider;
import java.io.*;

// Stream in chunks on the WebView bridge thread. Never accept a filesystem path.
final class Exports {
    final MainActivity app;
    final ContentResolver resolver;
    OutputStream output;
    Uri pending;
    File share;
    Exports(MainActivity a) {
        app = a;
        resolver = a.getContentResolver();
        File[] old = new File(a.getCacheDir(), "shared").listFiles();
        if (old != null) for (File file : old)
            if (file.lastModified() < System.currentTimeMillis() - 86400000L) file.delete();
    }
    @JavascriptInterface public synchronized boolean begin(String name, boolean sharing) {
        if (output != null || name.length() > 200 || !name.equals(new File(name).getName())) return false;
        boolean audio = name.endsWith(".mp3");
        if (!audio && (sharing || !name.endsWith(".json"))) return false;
        try {
            if (sharing) {
                File dir = new File(app.getCacheDir(), "shared");
                dir.mkdirs();
                share = File.createTempFile("rafiq-", ".mp3", dir);
                output = new FileOutputStream(share);
            } else {
                ContentValues v = new ContentValues();
                v.put(Downloads.DISPLAY_NAME, name);
                v.put(Downloads.MIME_TYPE, audio ? "audio/mpeg" : "application/json");
                v.put(Downloads.IS_PENDING, 1);
                pending = resolver.insert(Downloads.EXTERNAL_CONTENT_URI, v);
                if (pending == null) return false;
                output = resolver.openOutputStream(pending);
                if (output == null) throw new IOException();
            }
            return true;
        } catch (Exception e) { cancel(); return false; }
    }
    @JavascriptInterface public synchronized boolean append(String data) {
        try {
            output.write(Base64.decode(data, Base64.NO_WRAP));
            return true;
        } catch (Exception e) { cancel(); return false; }
    }
    @JavascriptInterface public synchronized boolean finish(String name) {
        try {
            output.close();
            output = null;
            if (pending != null) {
                ContentValues v = new ContentValues();
                v.put(Downloads.IS_PENDING, 0);
                if (resolver.update(pending, v, null, null) != 1) throw new IOException();
                pending = null;
            } else {
                Uri u = FileProvider.getUriForFile(app, app.getPackageName() + ".exports", share, name);
                send(new Intent(Intent.ACTION_SEND).setType("audio/mpeg").putExtra(Intent.EXTRA_STREAM, u)
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
                share = null;
            }
            return true;
        } catch (Exception e) { cancel(); return false; }
    }
    @JavascriptInterface public void link(String url) {
        if (url.matches("https://devship-pro\\.github\\.io/rafiq/#/sync/[a-z2-9]{32}"))
            send(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, url));
    }
    private void send(Intent i) {
        app.runOnUiThread(() -> app.startActivity(Intent.createChooser(i, null)));
    }
    @JavascriptInterface public synchronized void cancel() {
        try { if (output != null) output.close(); } catch (IOException ignored) {}
        if (share != null) share.delete();
        if (pending != null) resolver.delete(pending, null, null);
        output = null;
        pending = null;
        share = null;
    }
}
