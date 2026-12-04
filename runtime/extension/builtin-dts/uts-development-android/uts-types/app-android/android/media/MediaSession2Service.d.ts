import List from '../../java/util/List';
import Service from '../../android/app/Service';
import MediaNotification from '../../android/media/MediaSession2Service/MediaNotification';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import ControllerInfo from '../../android/media/MediaSession2/ControllerInfo';
import MediaSession2 from '../../android/media/MediaSession2';
import IBinder from '../../android/os/IBinder';
export default class MediaSession2Service extends Service {
    public static class: Class<MediaSession2Service>;
    public static SERVICE_INTERFACE: string;
    static MediaNotification: typeof MediaNotification;
    public constructor();
    public onDestroy(): void;
    public addSession(param0: MediaSession2): void;
    public removeSession(param0: MediaSession2): void;
    public onCreate(): void;
    public getSessions(): List<any>;
    public onUpdateNotification(param0: MediaSession2): MediaNotification;
    public onGetSession(param0: ControllerInfo): MediaSession2;
    public onBind(param0: Intent): IBinder;
}
