import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class AuthenticatorDescription implements Parcelable {
    public static class: Class<AuthenticatorDescription>;
    public accountPreferencesId: number;
    public labelId: number;
    public smallIconId: number;
    public iconId: number;
    public customTokens: boolean;
    public packageName: string;
    public type: string;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: string, param2: number, param3: number, param4: number, param5: number);
    public constructor(param0: string, param1: string, param2: number, param3: number, param4: number, param5: number, param6: boolean);
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
    public static newKey(param0: string): AuthenticatorDescription;
}
