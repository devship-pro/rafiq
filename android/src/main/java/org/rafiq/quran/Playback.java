package org.rafiq.quran;

import android.app.*;
import android.content.*;
import android.media.MediaMetadata;
import android.media.session.*;
import android.os.IBinder;
import java.lang.ref.WeakReference;

// The existing players own timing and repeat logic. Android dispatches transport controls.
public class Playback extends Service {
    static WeakReference<MainActivity> host = new WeakReference<>(null);
    static Playback active;
    private MediaSession session;
    static PendingIntent open(Context c) {
        return PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    }
    public IBinder onBind(Intent i) { return null; }
    @Override public void onCreate() {
        super.onCreate();
        active = this;
        getSystemService(NotificationManager.class).createNotificationChannel(
            new NotificationChannel("audio", "Audio", NotificationManager.IMPORTANCE_LOW));
        session = new MediaSession(this, "Rafiq");
        session.setSessionActivity(open(this));
        session.setCallback(new MediaSession.Callback() {
            private void dispatch(String key) {
                MainActivity a = host.get();
                if (a != null) a.web.evaluateJavascript("window.phoneControls?." + key + "?.()", null);
            }
            public void onPlay() { dispatch("play"); }
            public void onPause() { dispatch("pause"); }
            public void onStop() { dispatch("pause"); stopSelf(); }
            public void onSkipToNext() { dispatch("next"); }
            public void onSkipToPrevious() { dispatch("prev"); }
        });
        session.setActive(true);
    }
    @Override public int onStartCommand(Intent intent, int flags, int id) {
        if ("toggle".equals(intent.getAction())) {
            if (session.getController().getPlaybackState() == null) stopSelf();
            else {
                android.media.session.MediaController c = session.getController();
                if (c.getPlaybackState().getState() == PlaybackState.STATE_PLAYING) c.getTransportControls().pause();
                else c.getTransportControls().play();
            }
        } else update(intent);
        return START_NOT_STICKY;
    }
    void update(Intent i) {
        boolean playing = "playing".equals(i.getStringExtra("status"));
        String title = i.getStringExtra("title"), artist = i.getStringExtra("artist");
        session.setMetadata(new MediaMetadata.Builder().putString(MediaMetadata.METADATA_KEY_TITLE, title)
            .putString(MediaMetadata.METADATA_KEY_ARTIST, artist).build());
        long actions = PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE;
        if (i.getBooleanExtra("queue", false)) actions |= PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS;
        session.setPlaybackState(new PlaybackState.Builder().setActions(actions)
            .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, -1, playing ? 1 : 0).build());
        PendingIntent toggle = PendingIntent.getService(this, 1, new Intent(this, Playback.class)
            .setAction("toggle"), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, "audio").setSmallIcon(R.drawable.star)
            .setContentTitle(title).setContentText(artist).setContentIntent(open(this)).setOnlyAlertOnce(true)
            .addAction(new Notification.Action.Builder(playing ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play,
                playing ? "Pause" : "Play", toggle).build())
            .setStyle(new Notification.MediaStyle().setShowActionsInCompactView(0).setMediaSession(session.getSessionToken())).build();
        if (playing) startForeground(1, n);
        else {
            stopForeground(STOP_FOREGROUND_DETACH);
            getSystemService(NotificationManager.class).notify(1, n);
        }
    }
    @Override public void onDestroy() {
        active = null;
        session.release();
        getSystemService(NotificationManager.class).cancel(1);
        super.onDestroy();
    }
}
