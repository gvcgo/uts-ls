import Request from '../../../android/app/VoiceInteractor/Request';
import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
export default class CommandRequest extends Request {
    public static class: Class<CommandRequest>;
    public constructor(param0: string, param1: Bundle);
    public onCommandResult(param0: boolean, param1: Bundle): void;
}
