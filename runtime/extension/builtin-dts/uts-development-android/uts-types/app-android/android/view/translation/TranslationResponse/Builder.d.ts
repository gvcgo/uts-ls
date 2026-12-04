import SparseArray from '../../../../android/util/SparseArray';
import ViewTranslationResponse from '../../../../android/view/translation/ViewTranslationResponse';
import TranslationResponse from '../../../../android/view/translation/TranslationResponse';
import Class from '../../../../java/lang/Class';
import TranslationResponseValue from '../../../../android/view/translation/TranslationResponseValue';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public setTranslationResponseValues(param0: SparseArray<any>): Builder;
    public setViewTranslationResponse(param0: number, param1: ViewTranslationResponse): Builder;
    public setFinalResponse(param0: boolean): Builder;
    public build(): TranslationResponse;
    public setTranslationResponseValue(param0: number, param1: TranslationResponseValue): Builder;
    public setViewTranslationResponses(param0: SparseArray<any>): Builder;
}
