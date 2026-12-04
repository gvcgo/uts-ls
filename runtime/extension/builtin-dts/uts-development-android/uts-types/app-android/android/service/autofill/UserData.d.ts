import Builder from '../../../android/service/autofill/UserData/Builder';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class UserData implements Parcelable {
    public static class: Class<UserData>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getId(): string;
    public toString(): string;
    public getFieldClassificationAlgorithm(): string;
    public describeContents(): number;
    public getFieldClassificationAlgorithmForCategory(param0: string): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public static getMinValueLength(): number;
    public static getMaxFieldClassificationIdsSize(): number;
    public static getMaxUserDataSize(): number;
    public static getMaxCategoryCount(): number;
    public static getMaxValueLength(): number;
}
