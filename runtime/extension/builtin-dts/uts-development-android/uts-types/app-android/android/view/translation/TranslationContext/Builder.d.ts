import TranslationSpec from '../../../../android/view/translation/TranslationSpec';
import Class from '../../../../java/lang/Class';
import TranslationContext from '../../../../android/view/translation/TranslationContext';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: TranslationSpec, param1: TranslationSpec);
    public build(): TranslationContext;
    public setTranslationFlags(param0: number): Builder;
}
