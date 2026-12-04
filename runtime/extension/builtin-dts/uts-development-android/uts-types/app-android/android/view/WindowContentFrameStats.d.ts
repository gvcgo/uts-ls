import Parcelable from '../../android/os/Parcelable';
import FrameStats from '../../android/view/FrameStats';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class WindowContentFrameStats extends FrameStats implements Parcelable {
    public static class: Class<WindowContentFrameStats>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFrameReadyTimeNano(param0: number): number;
    public describeContents(): number;
    public getFramePostedTimeNano(param0: number): number;
}
