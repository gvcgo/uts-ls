import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class Property implements Parcelable {
    public static class: Class<Property>;
    public static CREATOR: Creator<any>;
    public constructor();
    public isInteger(): boolean;
    public getInteger(): number;
    public getResourceId(): number;
    public getName(): string;
    public isBoolean(): boolean;
    public isResourceId(): boolean;
    public describeContents(): number;
    public isFloat(): boolean;
    public isString(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getBoolean(): boolean;
    public getFloat(): number;
    public getString(): string;
    public getClassName(): string;
    public getPackageName(): string;
}
