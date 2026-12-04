import List from '../../java/util/List';
import Parcelable from '../../android/os/Parcelable';
import BluetoothGattCharacteristic from '../../android/bluetooth/BluetoothGattCharacteristic';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import UUID from '../../java/util/UUID';
import Parcel from '../../android/os/Parcel';
export default class BluetoothGattService implements Parcelable {
    public static class: Class<BluetoothGattService>;
    protected mCharacteristics: List<any>;
    protected mIncludedServices: List<any>;
    public static CREATOR: Creator<any>;
    public static SERVICE_TYPE_SECONDARY: number;
    public static SERVICE_TYPE_PRIMARY: number;
    public constructor(param0: UUID, param1: number);
    public getIncludedServices(): List<any>;
    public getCharacteristic(param0: UUID): BluetoothGattCharacteristic;
    public describeContents(): number;
    public getInstanceId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCharacteristics(): List<any>;
    public addService(param0: BluetoothGattService): boolean;
    public getType(): number;
    public addCharacteristic(param0: BluetoothGattCharacteristic): boolean;
    public getUuid(): UUID;
}
