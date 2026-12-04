import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import OutputStream from '../../java/io/OutputStream';
import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class BluetoothSocket implements Closeable {
    public static class: Class<BluetoothSocket>;
    public static TYPE_SCO: number;
    public static TYPE_RFCOMM: number;
    public static TYPE_L2CAP: number;
    public constructor();
    public getMaxReceivePacketSize(): number;
    public getRemoteDevice(): BluetoothDevice;
    public close(): void;
    public getInputStream(): InputStream;
    public getMaxTransmitPacketSize(): number;
    public isConnected(): boolean;
    protected finalize(): void;
    public getConnectionType(): number;
    public getOutputStream(): OutputStream;
    public connect(): void;
}
