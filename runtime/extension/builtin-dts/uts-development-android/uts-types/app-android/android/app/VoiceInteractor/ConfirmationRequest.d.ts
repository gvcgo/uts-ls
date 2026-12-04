import Request from '../../../android/app/VoiceInteractor/Request';
import Bundle from '../../../android/os/Bundle';
import Prompt from '../../../android/app/VoiceInteractor/Prompt';
import Class from '../../../java/lang/Class';
export default class ConfirmationRequest extends Request {
    public static class: Class<ConfirmationRequest>;
    public constructor(param0: Prompt, param1: Bundle);
    public onConfirmationResult(param0: boolean, param1: Bundle): void;
}
