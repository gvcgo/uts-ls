import Class from '../../../java/lang/Class';
import AdvertiseSettings from '../../../android/bluetooth/le/AdvertiseSettings';
export default class AdvertiseCallback {
    public static class: Class<AdvertiseCallback>;
    public static ADVERTISE_FAILED_INTERNAL_ERROR: number;
    public static ADVERTISE_FAILED_TOO_MANY_ADVERTISERS: number;
    public static ADVERTISE_FAILED_ALREADY_STARTED: number;
    public static ADVERTISE_FAILED_FEATURE_UNSUPPORTED: number;
    public static ADVERTISE_FAILED_DATA_TOO_LARGE: number;
    public constructor();
    public onStartFailure(param0: number): void;
    public onStartSuccess(param0: AdvertiseSettings): void;
}
