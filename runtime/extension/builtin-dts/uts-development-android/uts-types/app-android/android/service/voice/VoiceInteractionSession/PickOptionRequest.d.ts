import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Prompt from '../../../../android/app/VoiceInteractor/Prompt';
import Request from '../../../../android/service/voice/VoiceInteractionSession/Request';
import Option from '../../../../android/app/VoiceInteractor/PickOptionRequest/Option';
import Class from '../../../../java/lang/Class';
export default class PickOptionRequest extends Request {
    public static class: Class<PickOptionRequest>;
    public constructor();
    public getOptions(): Option[];
    public getPrompt(): CharSequence;
    public sendIntermediatePickOptionResult(param0: Option[], param1: Bundle): void;
    public sendPickOptionResult(param0: Option[], param1: Bundle): void;
    public getVoicePrompt(): Prompt;
}
