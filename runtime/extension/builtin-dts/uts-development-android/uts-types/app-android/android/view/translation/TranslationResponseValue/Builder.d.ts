import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import TranslationResponseValue from '../../../../android/view/translation/TranslationResponseValue';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public setText(param0: CharSequence): Builder;
    public build(): TranslationResponseValue;
    public setExtras(param0: Bundle): Builder;
    public setTransliteration(param0: CharSequence): Builder;
}
