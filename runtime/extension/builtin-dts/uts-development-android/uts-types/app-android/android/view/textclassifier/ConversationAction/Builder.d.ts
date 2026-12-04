import ConversationAction from '../../../../android/view/textclassifier/ConversationAction';
import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import RemoteAction from '../../../../android/app/RemoteAction';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setExtras(param0: Bundle): Builder;
    public setTextReply(param0: CharSequence): Builder;
    public setAction(param0: RemoteAction): Builder;
    public setConfidenceScore(param0: number): Builder;
    public build(): ConversationAction;
}
