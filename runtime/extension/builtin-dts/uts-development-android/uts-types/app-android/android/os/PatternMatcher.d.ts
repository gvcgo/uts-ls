import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class PatternMatcher implements Parcelable {
    public static class: Class<PatternMatcher>;
    public static PATTERN_LITERAL: number;
    public static CREATOR: Creator<any>;
    public static PATTERN_SUFFIX: number;
    public static PATTERN_PREFIX: number;
    public static PATTERN_SIMPLE_GLOB: number;
    public static PATTERN_ADVANCED_GLOB: number;
    public constructor(param0: Parcel);
    public constructor(param0: string, param1: number);
    public getPath(): string;
    public toString(): string;
    public match(param0: string): boolean;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getType(): number;
}
