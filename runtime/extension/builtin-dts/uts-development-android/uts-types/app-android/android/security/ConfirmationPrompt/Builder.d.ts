import Context from '../../../android/content/Context';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import ConfirmationPrompt from '../../../android/security/ConfirmationPrompt';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context);
    public setExtraData(param0: number[]): Builder;
    public setPromptText(param0: CharSequence): Builder;
    public build(): ConfirmationPrompt;
}
