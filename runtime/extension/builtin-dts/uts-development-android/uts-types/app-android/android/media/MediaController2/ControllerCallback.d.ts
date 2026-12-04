import MediaController2 from '../../../android/media/MediaController2';
import Bundle from '../../../android/os/Bundle';
import Session2CommandGroup from '../../../android/media/Session2CommandGroup';
import Result from '../../../android/media/Session2Command/Result';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Session2Command from '../../../android/media/Session2Command';
export default class ControllerCallback {
    public static class: Class<ControllerCallback>;
    public constructor();
    public onDisconnected(param0: MediaController2): void;
    public onConnected(param0: MediaController2, param1: Session2CommandGroup): void;
    public onSessionCommand(param0: MediaController2, param1: Session2Command, param2: Bundle): Result;
    public onPlaybackActiveChanged(param0: MediaController2, param1: boolean): void;
    public onCommandResult(param0: MediaController2, param1: Object, param2: Session2Command, param3: Result): void;
}
