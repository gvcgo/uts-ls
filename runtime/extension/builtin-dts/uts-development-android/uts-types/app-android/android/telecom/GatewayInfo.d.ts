import Parcelable from '../../android/os/Parcelable';
import Uri from '../../android/net/Uri';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class GatewayInfo implements Parcelable {
    public static class: Class<GatewayInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: Uri, param2: Uri);
    public getOriginalAddress(): Uri;
    public writeToParcel(param0: Parcel, param1: number): void;
    public isEmpty(): boolean;
    public getGatewayProviderPackageName(): string;
    public getGatewayAddress(): Uri;
    public describeContents(): number;
}
