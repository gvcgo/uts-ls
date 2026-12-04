import List from '../../java/util/List';
import Bundle from '../../android/os/Bundle';
import Class from '../../java/lang/Class';
import Location from '../../android/location/Location';
export default interface LocationListener {
    onLocationChanged(param0: Location): void;
    onProviderDisabled(param0: string): void;
    onStatusChanged(param0: string, param1: number, param2: Bundle): void;
    onProviderEnabled(param0: string): void;
    onFlushComplete(param0: number): void;
    onLocationChanged(param0: List<any>): void;
}
