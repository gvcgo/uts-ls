import PatternMatcher from '../../../android/os/PatternMatcher';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class PathPermission extends PatternMatcher {
    public static class: Class<PathPermission>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor(param0: string, param1: number, param2: string, param3: string);
    public getReadPermission(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getWritePermission(): string;
}
