import List from '../../../java/util/List';
import Range from '../../../android/util/Range';
import Class from '../../../java/lang/Class';
import Size from '../../../android/util/Size';
export default class CameraExtensionCharacteristics {
    public static class: Class<CameraExtensionCharacteristics>;
    public static EXTENSION_BOKEH: number;
    public static EXTENSION_NIGHT: number;
    public static EXTENSION_AUTOMATIC: number;
    public static EXTENSION_BEAUTY: number;
    public static EXTENSION_HDR: number;
    public constructor();
    public getExtensionSupportedSizes<T>(param0: number, param1: Class<any>): List<any>;
    public getSupportedExtensions(): List<any>;
    public getExtensionSupportedSizes(param0: number, param1: number): List<any>;
    public getEstimatedCaptureLatencyRangeMillis(param0: number, param1: Size, param2: number): Range<any>;
}
