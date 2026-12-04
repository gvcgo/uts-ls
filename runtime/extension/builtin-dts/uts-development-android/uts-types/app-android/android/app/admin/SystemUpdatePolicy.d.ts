import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import ValidationFailedException from '../../../android/app/admin/SystemUpdatePolicy/ValidationFailedException';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SystemUpdatePolicy implements Parcelable {
    public static class: Class<SystemUpdatePolicy>;
    public static TYPE_INSTALL_AUTOMATIC: number;
    public static TYPE_INSTALL_WINDOWED: number;
    public static CREATOR: Creator<any>;
    public static TYPE_POSTPONE: number;
    static ValidationFailedException: typeof ValidationFailedException;
    public toString(): string;
    public describeContents(): number;
    public getInstallWindowEnd(): number;
    public getInstallWindowStart(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPolicyType(): number;
    public getFreezePeriods(): List<any>;
    public setFreezePeriods(param0: List<any>): SystemUpdatePolicy;
    public static createPostponeInstallPolicy(): SystemUpdatePolicy;
    public static createAutomaticInstallPolicy(): SystemUpdatePolicy;
    public static createWindowedInstallPolicy(param0: number, param1: number): SystemUpdatePolicy;
}
