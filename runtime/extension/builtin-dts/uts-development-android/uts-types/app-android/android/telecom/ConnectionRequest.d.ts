import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Uri from '../../android/net/Uri';
import RttTextStream from '../../android/telecom/Connection/RttTextStream';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import PhoneAccountHandle from '../../android/telecom/PhoneAccountHandle';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
export default class ConnectionRequest implements Parcelable {
    public static class: Class<ConnectionRequest>;
    public static CREATOR: Creator<any>;
    public constructor(param0: PhoneAccountHandle, param1: Uri, param2: Bundle, param3: number);
    public constructor(param0: PhoneAccountHandle, param1: Uri, param2: Bundle);
    public getAccountHandle(): PhoneAccountHandle;
    public isRequestingRtt(): boolean;
    public toString(): string;
    public getExtras(): Bundle;
    public getAddress(): Uri;
    public isAdhocConferenceCall(): boolean;
    public describeContents(): number;
    public getRttTextStream(): RttTextStream;
    public getVideoState(): number;
    public getParticipants(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
}
