import ColorFilter from '../../android/graphics/ColorFilter';
import Class from '../../java/lang/Class';
import ColorMatrix from '../../android/graphics/ColorMatrix';
export default class ColorMatrixColorFilter extends ColorFilter {
    public static class: Class<ColorMatrixColorFilter>;
    public constructor(param0: number[]);
    public constructor(param0: ColorMatrix);
    public getColorMatrix(param0: ColorMatrix): void;
}
