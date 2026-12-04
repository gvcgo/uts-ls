import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import ComponentName from '../../android/content/ComponentName';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Session2Token implements Parcelable {
    public static class: Class<Session2Token>;
    public static TYPE_SESSION_SERVICE: number;
    public static TYPE_SESSION: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: Context, param1: ComponentName);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getExtras(): Bundle;
    public getServiceName(): string;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getUid(): number;
    public getType(): number;
    public hashCode(): number;
    public getPackageName(): string;
}
