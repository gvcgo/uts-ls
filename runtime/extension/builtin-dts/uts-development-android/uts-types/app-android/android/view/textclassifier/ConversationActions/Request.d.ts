import EntityConfig from '../../../../android/view/textclassifier/TextClassifier/EntityConfig';
import List from '../../../../java/util/List';
import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
import Builder from '../../../../android/view/textclassifier/ConversationActions/Request/Builder';
export default class Request implements Parcelable {
    public static class: Class<Request>;
    public static CREATOR: Creator<any>;
    public static HINT_FOR_NOTIFICATION: string;
    public static HINT_FOR_IN_APP: string;
    static Builder: typeof Builder;
    public getExtras(): Bundle;
    public getTypeConfig(): EntityConfig;
    public getConversation(): List<any>;
    public getCallingPackageName(): string;
    public getMaxSuggestions(): number;
    public describeContents(): number;
    public getHints(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
}
