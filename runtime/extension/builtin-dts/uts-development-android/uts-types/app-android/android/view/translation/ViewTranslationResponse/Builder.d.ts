import ViewTranslationResponse from '../../../../android/view/translation/ViewTranslationResponse';
import Class from '../../../../java/lang/Class';
import AutofillId from '../../../../android/view/autofill/AutofillId';
import TranslationResponseValue from '../../../../android/view/translation/TranslationResponseValue';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: AutofillId);
    public build(): ViewTranslationResponse;
    public setValue(param0: string, param1: TranslationResponseValue): Builder;
}
