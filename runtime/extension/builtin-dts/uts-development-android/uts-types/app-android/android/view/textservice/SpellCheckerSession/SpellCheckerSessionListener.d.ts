import SentenceSuggestionsInfo from '../../../../android/view/textservice/SentenceSuggestionsInfo';
import SuggestionsInfo from '../../../../android/view/textservice/SuggestionsInfo';
import Class from '../../../../java/lang/Class';
export default interface SpellCheckerSessionListener {
    onGetSentenceSuggestions(param0: SentenceSuggestionsInfo[]): void;
    onGetSuggestions(param0: SuggestionsInfo[]): void;
}
