import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import PackageManager from '../../../android/content/pm/PackageManager';
import ComponentName from '../../../android/content/ComponentName';
import Creator from '../../../android/os/Parcelable/Creator';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Parcel from '../../../android/os/Parcel';
import ServiceInfo from '../../../android/content/pm/ServiceInfo';
import Class from '../../../java/lang/Class';
import SpellCheckerSubtype from '../../../android/view/textservice/SpellCheckerSubtype';
export default class SpellCheckerInfo implements Parcelable {
    public static class: Class<SpellCheckerInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getId(): string;
    public getComponent(): ComponentName;
    public getServiceInfo(): ServiceInfo;
    public loadLabel(param0: PackageManager): CharSequence;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSubtypeAt(param0: number): SpellCheckerSubtype;
    public getSettingsActivity(): string;
    public getSubtypeCount(): number;
    public getPackageName(): string;
    public loadIcon(param0: PackageManager): Drawable;
}
