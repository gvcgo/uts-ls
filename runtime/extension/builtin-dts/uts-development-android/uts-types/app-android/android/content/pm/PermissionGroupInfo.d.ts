import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import PackageManager from '../../../android/content/pm/PackageManager';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import PackageItemInfo from '../../../android/content/pm/PackageItemInfo';
export default class PermissionGroupInfo extends PackageItemInfo implements Parcelable {
    public static class: Class<PermissionGroupInfo>;
    public priority: number;
    public nonLocalizedDescription: CharSequence;
    public descriptionRes: number;
    public flags: number;
    public static FLAG_PERSONAL_INFO: number;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: PermissionGroupInfo);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public loadDescription(param0: PackageManager): CharSequence;
    public describeContents(): number;
}
