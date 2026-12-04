import RectF from '../../../android/graphics/RectF';
import Context from '../../../android/content/Context';
import Parcelable from '../../../android/os/Parcelable';
import Drawable from '../../../android/graphics/drawable/Drawable';
import List from '../../../java/util/List';
import Bitmap from '../../../android/graphics/Bitmap';
import Map from '../../../java/util/Map';
import View from '../../../android/view/View';
import OnSharedElementsReadyListener from '../../../androidx/core/app/SharedElementCallback/OnSharedElementsReadyListener';
import Class from '../../../java/lang/Class';
import Matrix from '../../../android/graphics/Matrix';
export default class SharedElementCallback {
    public static class: Class<SharedElementCallback>;
    static OnSharedElementsReadyListener: typeof OnSharedElementsReadyListener;
    public constructor();
    public onSharedElementStart(param0: List<any>, param1: List<any>, param2: List<any>): void;
    public onCreateSnapshotView(param0: Context, param1: Parcelable): View;
    public onRejectSharedElements(param0: List<any>): void;
    public onSharedElementsArrived(param0: List<any>, param1: List<any>, param2: OnSharedElementsReadyListener): void;
    public onMapSharedElements(param0: List<any>, param1: Map<any, any>): void;
    public onSharedElementEnd(param0: List<any>, param1: List<any>, param2: List<any>): void;
    public onCaptureSharedElementSnapshot(param0: View, param1: Matrix, param2: RectF): Parcelable;
}
