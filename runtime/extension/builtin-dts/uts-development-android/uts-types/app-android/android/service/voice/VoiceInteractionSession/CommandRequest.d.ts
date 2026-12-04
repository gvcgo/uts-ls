import Bundle from '../../../../android/os/Bundle';
import Request from '../../../../android/service/voice/VoiceInteractionSession/Request';
import Class from '../../../../java/lang/Class';
export default class CommandRequest extends Request {
    public static class: Class<CommandRequest>;
    public constructor();
    public getCommand(): string;
    public sendIntermediateResult(param0: Bundle): void;
    public sendResult(param0: Bundle): void;
}
