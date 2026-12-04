import Surface from '../../../android/view/Surface';
import Executor from '../../../java/util/concurrent/Executor';
import Collection from '../../../java/util/Collection';
import ImageReader from '../../../android/media/ImageReader';
import Class from '../../../java/lang/Class';
import OnImageAvailableListener from '../../../android/media/ImageReader/OnImageAvailableListener';
import MultiResolutionStreamInfo from '../../../android/hardware/camera2/params/MultiResolutionStreamInfo';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class MultiResolutionImageReader implements AutoCloseable {
    public static class: Class<MultiResolutionImageReader>;
    public constructor(param0: Collection<any>, param1: number, param2: number);
    public getStreamInfoForImageReader(param0: ImageReader): MultiResolutionStreamInfo;
    protected finalize(): void;
    public flush(): void;
    public getSurface(): Surface;
    public setOnImageAvailableListener(param0: OnImageAvailableListener, param1: Executor): void;
    public close(): void;
}
