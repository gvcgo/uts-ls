import GnssNavigationMessage from '../../../android/location/GnssNavigationMessage';
import Class from '../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public static STATUS_LOCATION_DISABLED: number;
    public static STATUS_NOT_SUPPORTED: number;
    public static STATUS_READY: number;
    public constructor();
    public onStatusChanged(param0: number): void;
    public onGnssNavigationMessageReceived(param0: GnssNavigationMessage): void;
}
