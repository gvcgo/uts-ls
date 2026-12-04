import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Prompt from '../../../../android/app/VoiceInteractor/Prompt';
import Request from '../../../../android/service/voice/VoiceInteractionSession/Request';
import Class from '../../../../java/lang/Class';
export default class CompleteVoiceRequest extends Request {
    public static class: Class<CompleteVoiceRequest>;
    public constructor();
    public sendCompleteResult(param0: Bundle): void;
    public getMessage(): CharSequence;
    public getVoicePrompt(): Prompt;
}
