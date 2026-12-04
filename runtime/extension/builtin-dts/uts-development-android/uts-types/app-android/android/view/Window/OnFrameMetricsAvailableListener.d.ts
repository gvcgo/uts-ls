import Class from '../../../java/lang/Class';
import FrameMetrics from '../../../android/view/FrameMetrics';
import Window from '../../../android/view/Window';
export default interface OnFrameMetricsAvailableListener {
    onFrameMetricsAvailable(param0: Window, param1: FrameMetrics, param2: number): void;
}
