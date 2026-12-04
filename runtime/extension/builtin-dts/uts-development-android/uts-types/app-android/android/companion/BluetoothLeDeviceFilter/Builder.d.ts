import ByteOrder from '../../../java/nio/ByteOrder';
import BluetoothLeDeviceFilter from '../../../android/companion/BluetoothLeDeviceFilter';
import ScanFilter from '../../../android/bluetooth/le/ScanFilter';
import Class from '../../../java/lang/Class';
import Pattern from '../../../java/util/regex/Pattern';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setNamePattern(param0: Pattern): Builder;
    public setRawDataFilter(param0: number[], param1: number[]): Builder;
    public setRenameFromName(param0: string, param1: string, param2: number, param3: number): Builder;
    public build(): BluetoothLeDeviceFilter;
    public setScanFilter(param0: ScanFilter): Builder;
    public setRenameFromBytes(param0: string, param1: string, param2: number, param3: number, param4: ByteOrder): Builder;
}
