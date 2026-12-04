import Executor from '../../../java/util/concurrent/Executor';
import Callback from '../../../androidx/core/location/GnssStatusCompat/Callback';
import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
import Field from '../../../java/lang/reflect/Field';
import LocationManager from '../../../android/location/LocationManager';
import SimpleArrayMap from '../../../androidx/collection/SimpleArrayMap';
export default class LocationManagerCompat {
    public static class: Class<LocationManagerCompat>;
    public static registerGnssStatusCallback(param0: LocationManager, param1: Callback, param2: Handler): boolean;
    public static registerGnssStatusCallback(param0: LocationManager, param1: Executor, param2: Callback): boolean;
    public static isLocationEnabled(param0: LocationManager): boolean;
    public static unregisterGnssStatusCallback(param0: LocationManager, param1: Callback): void;
}
