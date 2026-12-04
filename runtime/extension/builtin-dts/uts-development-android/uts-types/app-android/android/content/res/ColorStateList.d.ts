import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class ColorStateList implements Parcelable {
    public static class: Class<ColorStateList>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number[][], param1: number[]);
    public isStateful(): boolean;
    public toString(): string;
    public isOpaque(): boolean;
    public withLStar(param0: number): ColorStateList;
    public describeContents(): number;
    public withAlpha(param0: number): ColorStateList;
    public getChangingConfigurations(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getColorForState(param0: number[], param1: number): number;
    public getDefaultColor(): number;
    public static createFromXml(param0: Resources, param1: XmlPullParser, param2: Theme): ColorStateList;
    public static createFromXml(param0: Resources, param1: XmlPullParser): ColorStateList;
    public static valueOf(param0: number): ColorStateList;
}
