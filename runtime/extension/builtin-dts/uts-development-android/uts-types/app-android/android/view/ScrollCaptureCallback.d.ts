import Consumer from '../../java/util/function/Consumer';
import Rect from '../../android/graphics/Rect';
import CancellationSignal from '../../android/os/CancellationSignal';
import Class from '../../java/lang/Class';
import ScrollCaptureSession from '../../android/view/ScrollCaptureSession';
import Runnable from '../../java/lang/Runnable';
export default interface ScrollCaptureCallback {
    onScrollCaptureStart(param0: ScrollCaptureSession, param1: CancellationSignal, param2: Runnable): void;
    onScrollCaptureImageRequest(param0: ScrollCaptureSession, param1: CancellationSignal, param2: Rect, param3: Consumer<any>): void;
    onScrollCaptureEnd(param0: Runnable): void;
    onScrollCaptureSearch(param0: CancellationSignal, param1: Consumer<any>): void;
}
