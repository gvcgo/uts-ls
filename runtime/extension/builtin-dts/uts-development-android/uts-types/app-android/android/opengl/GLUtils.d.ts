import Bitmap from '../../android/graphics/Bitmap';
import Class from '../../java/lang/Class';
export default class GLUtils {
    public static class: Class<GLUtils>;
    public static getType(param0: Bitmap): number;
    public static getInternalFormat(param0: Bitmap): number;
    public static texImage2D(param0: number, param1: number, param2: number, param3: Bitmap, param4: number): void;
    public static texImage2D(param0: number, param1: number, param2: number, param3: Bitmap, param4: number, param5: number): void;
    public static texSubImage2D(param0: number, param1: number, param2: number, param3: number, param4: Bitmap): void;
    public static texSubImage2D(param0: number, param1: number, param2: number, param3: number, param4: Bitmap, param5: number, param6: number): void;
    public static texImage2D(param0: number, param1: number, param2: Bitmap, param3: number): void;
    public static getEGLErrorString(param0: number): string;
}
