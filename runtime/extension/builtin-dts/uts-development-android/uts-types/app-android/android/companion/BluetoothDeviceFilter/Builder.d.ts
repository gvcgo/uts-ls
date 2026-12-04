import ParcelUuid from '../../../android/os/ParcelUuid';
import BluetoothDeviceFilter from '../../../android/companion/BluetoothDeviceFilter';
import Class from '../../../java/lang/Class';
import Pattern from '../../../java/util/regex/Pattern';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setNamePattern(param0: Pattern): Builder;
    public setAddress(param0: string): Builder;
    public addServiceUuid(param0: ParcelUuid, param1: ParcelUuid): Builder;
    public build(): BluetoothDeviceFilter;
}
