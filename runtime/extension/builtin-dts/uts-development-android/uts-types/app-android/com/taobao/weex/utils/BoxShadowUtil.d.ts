import List from '../../../../java/util/List';
import BoxShadowOptions from '../../../../com/taobao/weex/utils/BoxShadowUtil/BoxShadowOptions';
import View from '../../../../android/view/View';
import Canvas from '../../../../android/graphics/Canvas';
import Class from '../../../../java/lang/Class';
import Pattern from '../../../../java/util/regex/Pattern';
export default class BoxShadowUtil {
    public static class: Class<BoxShadowUtil>;
    static BoxShadowOptions: typeof BoxShadowOptions;
    public constructor();
    public static isBoxShadowEnabled(): boolean;
    public static parseBoxShadows(param0: string, param1: number): BoxShadowOptions[];
    public static setBoxShadowEnabled(param0: boolean): void;
    public static setBoxShadow(param0: View, param1: string, param2: number[], param3: number, param4: number): void;
}
