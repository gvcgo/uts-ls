import BluetoothSocket from '../../android/bluetooth/BluetoothSocket';
import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
export default class BluetoothServerSocket implements Closeable {
    public static class: Class<BluetoothServerSocket>;
    public constructor();
    public toString(): string;
    public getPsm(): number;
    public accept(): BluetoothSocket;
    public accept(param0: number): BluetoothSocket;
    public close(): void;
}
