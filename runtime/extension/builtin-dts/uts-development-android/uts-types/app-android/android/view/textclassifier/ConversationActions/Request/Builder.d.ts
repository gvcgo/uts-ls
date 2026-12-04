import EntityConfig from '../../../../../android/view/textclassifier/TextClassifier/EntityConfig';
import List from '../../../../../java/util/List';
import Bundle from '../../../../../android/os/Bundle';
import Request from '../../../../../android/view/textclassifier/ConversationActions/Request';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: List<any>);
    public setMaxSuggestions(param0: number): Builder;
    public build(): Request;
    public setTypeConfig(param0: EntityConfig): Builder;
    public setHints(param0: List<any>): Builder;
    public setExtras(param0: Bundle): Builder;
}
