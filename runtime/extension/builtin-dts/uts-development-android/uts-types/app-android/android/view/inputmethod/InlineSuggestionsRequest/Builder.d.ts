import List from '../../../../java/util/List';
import Bundle from '../../../../android/os/Bundle';
import InlinePresentationSpec from '../../../../android/widget/inline/InlinePresentationSpec';
import Class from '../../../../java/lang/Class';
import LocaleList from '../../../../android/os/LocaleList';
import InlineSuggestionsRequest from '../../../../android/view/inputmethod/InlineSuggestionsRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: List<any>);
    public build(): InlineSuggestionsRequest;
    public setInlinePresentationSpecs(param0: List<any>): Builder;
    public setMaxSuggestionCount(param0: number): Builder;
    public addInlinePresentationSpecs(param0: InlinePresentationSpec): Builder;
    public setExtras(param0: Bundle): Builder;
    public setInlineTooltipPresentationSpec(param0: InlinePresentationSpec): Builder;
    public setSupportedLocales(param0: LocaleList): Builder;
}
