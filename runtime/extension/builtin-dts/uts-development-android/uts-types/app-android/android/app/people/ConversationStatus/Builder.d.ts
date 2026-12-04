import ConversationStatus from '../../../../android/app/people/ConversationStatus';
import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import Icon from '../../../../android/graphics/drawable/Icon';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: number);
    public setIcon(param0: Icon): Builder;
    public build(): ConversationStatus;
    public setStartTimeMillis(param0: number): Builder;
    public setDescription(param0: CharSequence): Builder;
    public setEndTimeMillis(param0: number): Builder;
    public setAvailability(param0: number): Builder;
}
