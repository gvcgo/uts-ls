import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Message from '../../../android/view/textclassifier/ConversationActions/Message';
import Request from '../../../android/view/textclassifier/ConversationActions/Request';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ConversationActions implements Parcelable {
    public static class: Class<ConversationActions>;
    public static CREATOR: Creator<any>;
    static Message: typeof Message;
    static Request: typeof Request;
    public constructor(param0: List<any>, param1: string);
    public getId(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getConversationActions(): List<any>;
    public describeContents(): number;
}
