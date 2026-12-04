import Parcelable from '../../../android/os/Parcelable';
import Bitmap from '../../../android/graphics/Bitmap';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TaskDescription implements Parcelable {
    public static class: Class<TaskDescription>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: Bitmap);
    public constructor(param0: TaskDescription);
    public constructor(param0: string, param1: Bitmap, param2: number);
    public constructor();
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public constructor(param0: string, param1: number, param2: number);
    public toString(): string;
    public getIcon(): Bitmap;
    public equals(param0: Object): boolean;
    public getLabel(): string;
    public describeContents(): number;
    public readFromParcel(param0: Parcel): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPrimaryColor(): number;
}
