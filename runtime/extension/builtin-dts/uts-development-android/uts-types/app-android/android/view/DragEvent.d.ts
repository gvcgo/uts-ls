import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import ClipData from '../../android/content/ClipData';
import ClipDescription from '../../android/content/ClipDescription';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DragEvent implements Parcelable {
    public static class: Class<DragEvent>;
    public static ACTION_DRAG_EXITED: number;
    public static ACTION_DRAG_ENDED: number;
    public static CREATOR: Creator<any>;
    public static ACTION_DRAG_STARTED: number;
    public static ACTION_DRAG_LOCATION: number;
    public static ACTION_DROP: number;
    public static ACTION_DRAG_ENTERED: number;
    public getY(): number;
    public toString(): string;
    public getClipData(): ClipData;
    public getResult(): boolean;
    public getAction(): number;
    public getLocalState(): Object;
    public describeContents(): number;
    public getClipDescription(): ClipDescription;
    public getX(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
