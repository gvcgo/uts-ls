import GnssMeasurementsEvent from '../../../android/location/GnssMeasurementsEvent';
import Class from '../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public static STATUS_LOCATION_DISABLED: number;
    public static STATUS_NOT_ALLOWED: number;
    public static STATUS_NOT_SUPPORTED: number;
    public static STATUS_READY: number;
    public constructor();
    public onGnssMeasurementsReceived(param0: GnssMeasurementsEvent): void;
    public onStatusChanged(param0: number): void;
}
