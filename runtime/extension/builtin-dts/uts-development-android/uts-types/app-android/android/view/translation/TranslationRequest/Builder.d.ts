import List from '../../../../java/util/List';
import TranslationRequest from '../../../../android/view/translation/TranslationRequest';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): TranslationRequest;
    public setFlags(param0: number): Builder;
    public setViewTranslationRequests(param0: List<any>): Builder;
    public setTranslationRequestValues(param0: List<any>): Builder;
}
