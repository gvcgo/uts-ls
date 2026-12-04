import TranslationRequestValue from '../../../../android/view/translation/TranslationRequestValue';
import Class from '../../../../java/lang/Class';
import AutofillId from '../../../../android/view/autofill/AutofillId';
import ViewTranslationRequest from '../../../../android/view/translation/ViewTranslationRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: AutofillId, param1: number);
    public constructor(param0: AutofillId);
    public setValue(param0: string, param1: TranslationRequestValue): Builder;
    public build(): ViewTranslationRequest;
}
