import CharSequence from '../../../java/lang/CharSequence';
import PackageManager from '../../../android/content/pm/PackageManager';
import Intent from '../../../android/content/Intent';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Parcel from '../../../android/os/Parcel';
export default class LabeledIntent extends Intent {
    public static class: Class<LabeledIntent>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Intent, param1: string, param2: number, param3: number);
    public constructor(param0: Intent, param1: string, param2: CharSequence, param3: number);
    public constructor(param0: string, param1: CharSequence, param2: number);
    public constructor(param0: string, param1: number, param2: number);
    public loadLabel(param0: PackageManager): CharSequence;
    public getSourcePackage(): string;
    public readFromParcel(param0: Parcel): void;
    public getIconResource(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getNonLocalizedLabel(): CharSequence;
    public getLabelResource(): number;
    public loadIcon(param0: PackageManager): Drawable;
}
