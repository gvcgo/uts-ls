import SurfaceTexture from '../../android/graphics/SurfaceTexture';
import FloatBuffer from '../../java/nio/FloatBuffer';
import Class from '../../java/lang/Class';
export default class TextureRender {
    public static class: Class<TextureRender>;
    public constructor();
    public drawFrame(param0: SurfaceTexture): void;
    public checkGlError(param0: string): void;
    public surfaceCreated(): void;
    public changeFragmentShader(param0: string): void;
    public getTextureId(): number;
    public static saveFrame(param0: string, param1: number, param2: number): void;
}
