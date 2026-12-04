import Request from '../../../android/app/VoiceInteractor/Request';
import Bundle from '../../../android/os/Bundle';
import Prompt from '../../../android/app/VoiceInteractor/Prompt';
import Class from '../../../java/lang/Class';
export default class AbortVoiceRequest extends Request {
    public static class: Class<AbortVoiceRequest>;
    public constructor(param0: Prompt, param1: Bundle);
    public onAbortResult(param0: Bundle): void;
}
