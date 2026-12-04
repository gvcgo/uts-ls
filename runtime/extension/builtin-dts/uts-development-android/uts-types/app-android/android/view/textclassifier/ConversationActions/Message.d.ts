import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import CharSequence from '../../../../java/lang/CharSequence';
import ZonedDateTime from '../../../../java/time/ZonedDateTime';
import Person from '../../../../android/app/Person';
import Creator from '../../../../android/os/Parcelable/Creator';
import Builder from '../../../../android/view/textclassifier/ConversationActions/Message/Builder';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class Message implements Parcelable {
    public static class: Class<Message>;
    public static CREATOR: Creator<any>;
    public static PERSON_USER_SELF: Person;
    public static PERSON_USER_OTHERS: Person;
    static Builder: typeof Builder;
    public getText(): CharSequence;
    public getReferenceTime(): ZonedDateTime;
    public getExtras(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAuthor(): Person;
    public describeContents(): number;
}
