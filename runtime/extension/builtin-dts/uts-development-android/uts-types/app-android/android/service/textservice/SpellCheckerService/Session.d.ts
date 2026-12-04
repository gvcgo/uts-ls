import Bundle from '../../../../android/os/Bundle';
import SentenceSuggestionsInfo from '../../../../android/view/textservice/SentenceSuggestionsInfo';
import SuggestionsInfo from '../../../../android/view/textservice/SuggestionsInfo';
import TextInfo from '../../../../android/view/textservice/TextInfo';
import Class from '../../../../java/lang/Class';
export default class Session {
    public static class: Class<Session>;
    public constructor();
    public getSupportedAttributes(): number;
    public onCreate(): void;
    public onClose(): void;
    public onGetSuggestionsMultiple(param0: TextInfo[], param1: number, param2: boolean): SuggestionsInfo[];
    public onGetSuggestions(param0: TextInfo, param1: number): SuggestionsInfo;
    public onGetSentenceSuggestionsMultiple(param0: TextInfo[], param1: number): SentenceSuggestionsInfo[];
    public getBundle(): Bundle;
    public onCancel(): void;
    public getLocale(): string;
}
