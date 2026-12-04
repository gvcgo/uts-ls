import UsbDeviceConnection from '../../../android/hardware/usb/UsbDeviceConnection';
import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import HashMap from '../../../java/util/HashMap';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import UsbAccessory from '../../../android/hardware/usb/UsbAccessory';
import UsbDevice from '../../../android/hardware/usb/UsbDevice';
export default class UsbManager {
    public static class: Class<UsbManager>;
    public static ACTION_USB_ACCESSORY_ATTACHED: string;
    public static EXTRA_ACCESSORY: string;
    public static ACTION_USB_ACCESSORY_DETACHED: string;
    public static ACTION_USB_DEVICE_DETACHED: string;
    public static EXTRA_DEVICE: string;
    public static ACTION_USB_DEVICE_ATTACHED: string;
    public static EXTRA_PERMISSION_GRANTED: string;
    public constructor();
    public hasPermission(param0: UsbAccessory): boolean;
    public requestPermission(param0: UsbAccessory, param1: PendingIntent): void;
    public getAccessoryList(): UsbAccessory[];
    public openAccessory(param0: UsbAccessory): ParcelFileDescriptor;
    public requestPermission(param0: UsbDevice, param1: PendingIntent): void;
    public openDevice(param0: UsbDevice): UsbDeviceConnection;
    public hasPermission(param0: UsbDevice): boolean;
    public getDeviceList(): HashMap<any, any>;
}
