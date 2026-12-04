import UsbDeviceConnection from '../../../android/hardware/usb/UsbDeviceConnection';
import UsbEndpoint from '../../../android/hardware/usb/UsbEndpoint';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default class UsbRequest {
    public static class: Class<UsbRequest>;
    public constructor();
    protected finalize(): void;
    public queue(param0: ByteBuffer): boolean;
    public setClientData(param0: Object): void;
    public queue(param0: ByteBuffer, param1: number): boolean;
    public getEndpoint(): UsbEndpoint;
    public cancel(): boolean;
    public close(): void;
    public initialize(param0: UsbDeviceConnection, param1: UsbEndpoint): boolean;
    public getClientData(): Object;
}
