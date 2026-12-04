import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import CharSequence from '../../../../java/lang/CharSequence';
import Uri from '../../../../android/net/Uri';
import Person from '../../../../android/app/Person';
import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
export default class Message {
    public static class: Class<Message>;
    public constructor(param0: CharSequence, param1: number, param2: Person);
    public constructor(param0: CharSequence, param1: number, param2: CharSequence);
    public getSender(): CharSequence;
    public getSenderPerson(): Person;
    public getText(): CharSequence;
    public getDataMimeType(): string;
    public setData(param0: string, param1: Uri): Message;
    public getExtras(): Bundle;
    public getDataUri(): Uri;
    public getTimestamp(): number;
    public static getMessagesFromBundleArray(param0: Parcelable[]): List<any>;
}
