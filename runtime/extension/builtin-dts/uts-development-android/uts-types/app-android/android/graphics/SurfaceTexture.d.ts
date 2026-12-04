import OnFrameAvailableListener from '../../android/graphics/SurfaceTexture/OnFrameAvailableListener';
import Handler from '../../android/os/Handler';
import OutOfResourcesException from '../../android/graphics/SurfaceTexture/OutOfResourcesException';
import Class from '../../java/lang/Class';
export default class SurfaceTexture {
    public static class: Class<SurfaceTexture>;
    static OutOfResourcesException: typeof OutOfResourcesException;
    static OnFrameAvailableListener: typeof OnFrameAvailableListener;
    public constructor(param0: number);
    public constructor(param0: number, param1: boolean);
    public constructor(param0: boolean);
    public updateTexImage(): void;
    public getTransformMatrix(param0: number[]): void;
    public setOnFrameAvailableListener(param0: OnFrameAvailableListener, param1: Handler): void;
    public setDefaultBufferSize(param0: number, param1: number): void;
    public getTimestamp(): number;
    public release(): void;
    public setOnFrameAvailableListener(param0: OnFrameAvailableListener): void;
    public isReleased(): boolean;
    public releaseTexImage(): void;
    protected finalize(): void;
    public detachFromGLContext(): void;
    public attachToGLContext(param0: number): void;
}
