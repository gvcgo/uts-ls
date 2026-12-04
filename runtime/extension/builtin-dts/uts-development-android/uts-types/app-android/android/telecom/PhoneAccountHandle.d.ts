import Parcelable from '../../android/os/Parcelable';
import ComponentName from '../../android/content/ComponentName';
import UserHandle from '../../android/os/UserHandle';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class PhoneAccountHandle implements Parcelable {
    public static class: Class<PhoneAccountHandle>;
    public static CREATOR: Creator<any>;
    public constructor(param0: ComponentName, param1: string);
    public constructor(param0: ComponentName, param1: string, param2: UserHandle);
    public getId(): string;
    public getUserHandle(): UserHandle;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getComponentName(): ComponentName;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
