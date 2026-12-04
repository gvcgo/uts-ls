import Class from '../../../java/lang/Class';
import AdvertisingSet from '../../../android/bluetooth/le/AdvertisingSet';
export default class AdvertisingSetCallback {
    public static class: Class<AdvertisingSetCallback>;
    public static ADVERTISE_FAILED_TOO_MANY_ADVERTISERS: number;
    public static ADVERTISE_FAILED_DATA_TOO_LARGE: number;
    public static ADVERTISE_SUCCESS: number;
    public static ADVERTISE_FAILED_INTERNAL_ERROR: number;
    public static ADVERTISE_FAILED_ALREADY_STARTED: number;
    public static ADVERTISE_FAILED_FEATURE_UNSUPPORTED: number;
    public constructor();
    public onAdvertisingParametersUpdated(param0: AdvertisingSet, param1: number, param2: number): void;
    public onAdvertisingDataSet(param0: AdvertisingSet, param1: number): void;
    public onPeriodicAdvertisingParametersUpdated(param0: AdvertisingSet, param1: number): void;
    public onAdvertisingSetStarted(param0: AdvertisingSet, param1: number, param2: number): void;
    public onAdvertisingSetStopped(param0: AdvertisingSet): void;
    public onPeriodicAdvertisingDataSet(param0: AdvertisingSet, param1: number): void;
    public onPeriodicAdvertisingEnabled(param0: AdvertisingSet, param1: boolean, param2: number): void;
    public onAdvertisingEnabled(param0: AdvertisingSet, param1: boolean, param2: number): void;
    public onScanResponseDataSet(param0: AdvertisingSet, param1: number): void;
}
