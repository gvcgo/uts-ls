import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Builder from '../../../android/app/admin/FactoryResetProtectionPolicy/Builder';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FactoryResetProtectionPolicy implements Parcelable {
    public static class: Class<FactoryResetProtectionPolicy>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getFactoryResetProtectionAccounts(): List<any>;
    public isFactoryResetProtectionEnabled(): boolean;
}
