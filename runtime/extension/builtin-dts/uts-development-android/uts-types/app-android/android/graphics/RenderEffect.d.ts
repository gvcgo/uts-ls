import { BlendMode } from '../../android/graphics/BlendMode';
import ColorFilter from '../../android/graphics/ColorFilter';
import Rect from '../../android/graphics/Rect';
import Bitmap from '../../android/graphics/Bitmap';
import Shader from '../../android/graphics/Shader';
import Class from '../../java/lang/Class';
import { TileMode } from '../../android/graphics/Shader/TileMode';
export default class RenderEffect {
    public static class: Class<RenderEffect>;
    public static createBlurEffect(param0: number, param1: number, param2: TileMode): RenderEffect;
    public static createShaderEffect(param0: Shader): RenderEffect;
    public static createBitmapEffect(param0: Bitmap): RenderEffect;
    public static createBlendModeEffect(param0: RenderEffect, param1: RenderEffect, param2: BlendMode): RenderEffect;
    public static createColorFilterEffect(param0: ColorFilter): RenderEffect;
    public static createOffsetEffect(param0: number, param1: number, param2: RenderEffect): RenderEffect;
    public static createBitmapEffect(param0: Bitmap, param1: Rect, param2: Rect): RenderEffect;
    public static createColorFilterEffect(param0: ColorFilter, param1: RenderEffect): RenderEffect;
    public static createOffsetEffect(param0: number, param1: number): RenderEffect;
    public static createBlurEffect(param0: number, param1: number, param2: RenderEffect, param3: TileMode): RenderEffect;
    public static createChainEffect(param0: RenderEffect, param1: RenderEffect): RenderEffect;
}
