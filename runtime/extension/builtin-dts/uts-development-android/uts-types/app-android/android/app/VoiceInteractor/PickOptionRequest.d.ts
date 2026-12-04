import Request from '../../../android/app/VoiceInteractor/Request';
import Bundle from '../../../android/os/Bundle';
import Prompt from '../../../android/app/VoiceInteractor/Prompt';
import Option from '../../../android/app/VoiceInteractor/PickOptionRequest/Option';
import Class from '../../../java/lang/Class';
export default class PickOptionRequest extends Request {
    public static class: Class<PickOptionRequest>;
    static Option: typeof Option;
    public constructor(param0: Prompt, param1: Option[], param2: Bundle);
    public onPickOptionResult(param0: boolean, param1: Option[], param2: Bundle): void;
}
