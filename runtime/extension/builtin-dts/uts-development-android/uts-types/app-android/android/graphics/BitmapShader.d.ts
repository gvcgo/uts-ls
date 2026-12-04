import Bitmap from '../../android/graphics/Bitmap';
import Shader from '../../android/graphics/Shader';
import Class from '../../java/lang/Class';
import { TileMode } from '../../android/graphics/Shader/TileMode';
export default class BitmapShader extends Shader {
    public static class: Class<BitmapShader>;
    public constructor(param0: Bitmap, param1: TileMode, param2: TileMode);
}
