import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TextInfo implements Parcelable {
    public static class: Class<TextInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string);
    public constructor(param0: string, param1: number, param2: number);
    public constructor(param0: Parcel);
    public constructor(param0: CharSequence, param1: number, param2: number, param3: number, param4: number);
    public getCharSequence(): CharSequence;
    public getText(): string;
    public getSequence(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCookie(): number;
    public describeContents(): number;
}
