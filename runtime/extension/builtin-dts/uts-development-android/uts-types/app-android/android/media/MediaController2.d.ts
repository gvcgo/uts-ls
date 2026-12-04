import Bundle from '../../android/os/Bundle';
import Session2Token from '../../android/media/Session2Token';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Builder from '../../android/media/MediaController2/Builder';
import AutoCloseable from '../../java/lang/AutoCloseable';
import ControllerCallback from '../../android/media/MediaController2/ControllerCallback';
import Session2Command from '../../android/media/Session2Command';
export default class MediaController2 implements AutoCloseable {
    public static class: Class<MediaController2>;
    static Builder: typeof Builder;
    static ControllerCallback: typeof ControllerCallback;
    public constructor();
    public cancelSessionCommand(param0: Object): void;
    public isPlaybackActive(): boolean;
    public close(): void;
    public sendSessionCommand(param0: Session2Command, param1: Bundle): Object;
    public getConnectedToken(): Session2Token;
}
