import Class from '../../../java/lang/Class';
import Printer from '../../../android/util/Printer';
import Parcel from '../../../android/os/Parcel';
export default class RunningServiceInfo {
    public static class: Class<RunningServiceInfo>;
    public durationMillis: number;
    public serviceDetails: string;
    public constructor();
    public constructor(param0: Parcel);
    public dump(param0: Printer, param1: string): void;
    public writeToParcel(param0: Parcel, param1: number): void;
}
