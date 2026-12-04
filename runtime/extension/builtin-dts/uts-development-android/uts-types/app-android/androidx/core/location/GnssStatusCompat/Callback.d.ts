import Class from '../../../../java/lang/Class';
import GnssStatusCompat from '../../../../androidx/core/location/GnssStatusCompat';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onStarted(): void;
    public onFirstFix(param0: number): void;
    public onSatelliteStatusChanged(param0: GnssStatusCompat): void;
    public onStopped(): void;
}
