import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Drawable from '../../android/graphics/drawable/Drawable';
import Parcel from '../../android/os/Parcel';
import Color from '../../android/graphics/Color';
import Bitmap from '../../android/graphics/Bitmap';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class WallpaperColors implements Parcelable {
    public static class: Class<WallpaperColors>;
    public static CREATOR: Creator<any>;
    public static HINT_SUPPORTS_DARK_THEME: number;
    public static HINT_SUPPORTS_DARK_TEXT: number;
    public constructor(param0: Parcel);
    public constructor(param0: Color, param1: Color, param2: Color);
    public constructor(param0: Color, param1: Color, param2: Color, param3: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getSecondaryColor(): Color;
    public describeContents(): number;
    public getTertiaryColor(): Color;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getColorHints(): number;
    public getPrimaryColor(): Color;
    public hashCode(): number;
    public static fromDrawable(param0: Drawable): WallpaperColors;
    public static fromBitmap(param0: Bitmap): WallpaperColors;
}
