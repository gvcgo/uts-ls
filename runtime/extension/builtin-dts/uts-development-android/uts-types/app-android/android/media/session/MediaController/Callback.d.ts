import List from '../../../../java/util/List';
import PlaybackInfo from '../../../../android/media/session/MediaController/PlaybackInfo';
import MediaMetadata from '../../../../android/media/MediaMetadata';
import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import PlaybackState from '../../../../android/media/session/PlaybackState';
import Class from '../../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onQueueTitleChanged(param0: CharSequence): void;
    public onExtrasChanged(param0: Bundle): void;
    public onQueueChanged(param0: List<any>): void;
    public onSessionDestroyed(): void;
    public onPlaybackStateChanged(param0: PlaybackState): void;
    public onAudioInfoChanged(param0: PlaybackInfo): void;
    public onMetadataChanged(param0: MediaMetadata): void;
    public onSessionEvent(param0: string, param1: Bundle): void;
}
