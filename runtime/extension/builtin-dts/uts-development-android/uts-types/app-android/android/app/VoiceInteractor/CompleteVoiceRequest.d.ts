import Request from '../../../android/app/VoiceInteractor/Request';
import Bundle from '../../../android/os/Bundle';
import Prompt from '../../../android/app/VoiceInteractor/Prompt';
import Class from '../../../java/lang/Class';
export default class CompleteVoiceRequest extends Request {
    public static class: Class<CompleteVoiceRequest>;
    public constructor(param0: Prompt, param1: Bundle);
    public onCompleteResult(param0: Bundle): void;
}
