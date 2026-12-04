import List from '../../../java/util/List';
import CaptureResult from '../../../android/hardware/camera2/CaptureResult';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
export default class TotalCaptureResult extends CaptureResult {
    public static class: Class<TotalCaptureResult>;
    public constructor();
    public getPhysicalCameraResults(): Map<any, any>;
    public getPartialResults(): List<any>;
    public getPhysicalCameraTotalResults(): Map<any, any>;
}
