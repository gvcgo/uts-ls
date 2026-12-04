import Bundle from '../../android/os/Bundle';
import Session2Token from '../../android/media/Session2Token';
import AutoCloseable from '../../java/lang/AutoCloseable';
import Session2Command from '../../android/media/Session2Command';
import List from '../../java/util/List';
import SessionCallback from '../../android/media/MediaSession2/SessionCallback';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Builder from '../../android/media/MediaSession2/Builder';
import ControllerInfo from '../../android/media/MediaSession2/ControllerInfo';
export default class MediaSession2 implements AutoCloseable {
    public static class: Class<MediaSession2>;
    static Builder: typeof Builder;
    static SessionCallback: typeof SessionCallback;
    static ControllerInfo: typeof ControllerInfo;
    public constructor();
    public getId(): string;
    public setPlaybackActive(param0: boolean): void;
    public broadcastSessionCommand(param0: Session2Command, param1: Bundle): void;
    public getToken(): Session2Token;
    public sendSessionCommand(param0: ControllerInfo, param1: Session2Command, param2: Bundle): Object;
    public cancelSessionCommand(param0: ControllerInfo, param1: Object): void;
    public close(): void;
    public getConnectedControllers(): List<any>;
    public isPlaybackActive(): boolean;
}
