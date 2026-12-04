import Class from '../../../java/lang/Class';
import GnssStatus from '../../../android/location/GnssStatus';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onStarted(): void;
    public onSatelliteStatusChanged(param0: GnssStatus): void;
    public onFirstFix(param0: number): void;
    public onStopped(): void;
}
