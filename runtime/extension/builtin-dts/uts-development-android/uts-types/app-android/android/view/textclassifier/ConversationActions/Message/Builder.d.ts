import Bundle from '../../../../../android/os/Bundle';
import CharSequence from '../../../../../java/lang/CharSequence';
import Message from '../../../../../android/view/textclassifier/ConversationActions/Message';
import ZonedDateTime from '../../../../../java/time/ZonedDateTime';
import Person from '../../../../../android/app/Person';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Person);
    public setExtras(param0: Bundle): Builder;
    public setReferenceTime(param0: ZonedDateTime): Builder;
    public setText(param0: CharSequence): Builder;
    public build(): Message;
}
