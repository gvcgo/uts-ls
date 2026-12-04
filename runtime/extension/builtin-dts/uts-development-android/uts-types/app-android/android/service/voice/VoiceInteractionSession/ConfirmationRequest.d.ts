import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Prompt from '../../../../android/app/VoiceInteractor/Prompt';
import Request from '../../../../android/service/voice/VoiceInteractionSession/Request';
import Class from '../../../../java/lang/Class';
export default class ConfirmationRequest extends Request {
    public static class: Class<ConfirmationRequest>;
    public constructor();
    public getPrompt(): CharSequence;
    public sendConfirmationResult(param0: boolean, param1: Bundle): void;
    public getVoicePrompt(): Prompt;
}
