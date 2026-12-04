import Enum from '../../../../../../java/lang/Enum';
import Shader from '../../../../../../android/graphics/Shader';
import Class from '../../../../../../java/lang/Class';
import { EDGE } from '../../../../../../com/taobao/weex/dom/CSSShorthand/EDGE';
export default class BorderStyle extends Enum {
    public static class: Class<BorderStyle>;
    public static SOLID: BorderStyle;
    public static DOTTED: BorderStyle;
    public static DASHED: BorderStyle;
    public getLineShader(param0: number, param1: number, param2: EDGE): Shader;
    public static valueOf(param0: string): BorderStyle;
    public static values(): BorderStyle[];
}
