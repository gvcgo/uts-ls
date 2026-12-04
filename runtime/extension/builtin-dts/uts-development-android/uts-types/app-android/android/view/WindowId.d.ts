import Parcelable from '../../android/os/Parcelable';
import FocusObserver from '../../android/view/WindowId/FocusObserver';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class WindowId implements Parcelable {
    public static class: Class<WindowId>;
    public static CREATOR: Creator<any>;
    static FocusObserver: typeof FocusObserver;
    public constructor();
    public isFocused(): boolean;
    public toString(): string;
    public registerFocusObserver(param0: FocusObserver): void;
    public equals(param0: Object): boolean;
    public unregisterFocusObserver(param0: FocusObserver): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
