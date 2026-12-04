import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Prompt from '../../../../android/app/VoiceInteractor/Prompt';
import Request from '../../../../android/service/voice/VoiceInteractionSession/Request';
import Class from '../../../../java/lang/Class';
export default class AbortVoiceRequest extends Request {
    public static class: Class<AbortVoiceRequest>;
    public constructor();
    public getMessage(): CharSequence;
    public sendAbortResult(param0: Bundle): void;
    public getVoicePrompt(): Prompt;
}
