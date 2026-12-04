import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Result from '../../android/media/Session2Command/Result';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class Session2Command implements Parcelable {
    public static class: Class<Session2Command>;
    public static CREATOR: Creator<any>;
    public static COMMAND_CODE_CUSTOM: number;
    static Result: typeof Result;
    public constructor(param0: number);
    public constructor(param0: string, param1: Bundle);
    public getCustomExtras(): Bundle;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCustomAction(): string;
    public getCommandCode(): number;
    public describeContents(): number;
    public hashCode(): number;
}
