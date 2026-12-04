import Bundle from '../../../android/os/Bundle';
import Session2CommandGroup from '../../../android/media/Session2CommandGroup';
import Result from '../../../android/media/Session2Command/Result';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ControllerInfo from '../../../android/media/MediaSession2/ControllerInfo';
import MediaSession2 from '../../../android/media/MediaSession2';
import Session2Command from '../../../android/media/Session2Command';
export default class SessionCallback {
    public static class: Class<SessionCallback>;
    public constructor();
    public onConnect(param0: MediaSession2, param1: ControllerInfo): Session2CommandGroup;
    public onCommandResult(param0: MediaSession2, param1: ControllerInfo, param2: Object, param3: Session2Command, param4: Result): void;
    public onPostConnect(param0: MediaSession2, param1: ControllerInfo): void;
    public onDisconnected(param0: MediaSession2, param1: ControllerInfo): void;
    public onSessionCommand(param0: MediaSession2, param1: ControllerInfo, param2: Session2Command, param3: Bundle): Result;
}
