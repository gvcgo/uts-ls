import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Bitmap from '../../../android/graphics/Bitmap';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import TaskInfo from '../../../android/app/TaskInfo';
import Parcel from '../../../android/os/Parcel';
export default class RunningTaskInfo extends TaskInfo implements Parcelable {
    public static class: Class<RunningTaskInfo>;
    public id: number;
    public numRunning: number;
    public description: CharSequence;
    public thumbnail: Bitmap;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public readFromParcel(param0: Parcel): void;
}
