import Class from '../../../java/lang/Class';
import Printer from '../../../android/util/Printer';
import Parcel from '../../../android/os/Parcel';
export default class BatteryInfo {
    public static class: Class<BatteryInfo>;
    public checkinDetails: string;
    public usagePercent: number;
    public durationMicros: number;
    public usageDetails: string;
    public constructor();
    public constructor(param0: Parcel);
    public dump(param0: Printer, param1: string): void;
    public writeToParcel(param0: Parcel, param1: number): void;
}
