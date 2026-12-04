import Context from '../../../android/content/Context';
import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ApplicationInfo from '../../../android/content/pm/ApplicationInfo';
export default class SpellCheckerSubtype implements Parcelable {
    public static class: Class<SpellCheckerSubtype>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: string, param2: string);
    public equals(param0: Object): boolean;
    public getLanguageTag(): string;
    public getExtraValue(): string;
    public getDisplayName(param0: Context, param1: string, param2: ApplicationInfo): CharSequence;
    public describeContents(): number;
    public getLocale(): string;
    public containsExtraValueKey(param0: string): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getNameResId(): number;
    public getExtraValueOf(param0: string): string;
    public hashCode(): number;
}
