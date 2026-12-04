import Visualizer from '../../../../android/media/audiofx/Visualizer';
import Class from '../../../../java/lang/Class';
export default interface OnDataCaptureListener {
    onFftDataCapture(param0: Visualizer, param1: number[], param2: number): void;
    onWaveFormDataCapture(param0: Visualizer, param1: number[], param2: number): void;
}
