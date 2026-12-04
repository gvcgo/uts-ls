import EGLContext from '../../android/opengl/EGLContext';
import EGLSurface from '../../android/opengl/EGLSurface';
import Surface from '../../android/view/Surface';
import EGLDisplay from '../../android/opengl/EGLDisplay';
import Class from '../../java/lang/Class';
export default class InputSurface {
    public static class: Class<InputSurface>;
    public constructor(param0: Surface);
    public getWidth(): number;
    public setPresentationTime(param0: number): void;
    public release(): void;
    public makeUnCurrent(): void;
    public makeCurrent(): void;
    public getSurface(): Surface;
    public getHeight(): number;
    public swapBuffers(): boolean;
}
