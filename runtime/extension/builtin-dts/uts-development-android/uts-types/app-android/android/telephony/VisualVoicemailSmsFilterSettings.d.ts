import List from '../../java/util/List';
import Parcelable from '../../android/os/Parcelable';
import Builder from '../../android/telephony/VisualVoicemailSmsFilterSettings/Builder';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class VisualVoicemailSmsFilterSettings implements Parcelable {
    public static class: Class<VisualVoicemailSmsFilterSettings>;
    public destinationPort: number;
    public originatingNumbers: List<any>;
    public clientPrefix: string;
    public static CREATOR: Creator<any>;
    public static DESTINATION_PORT_DATA_SMS: number;
    public static DESTINATION_PORT_ANY: number;
    static Builder: typeof Builder;
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
