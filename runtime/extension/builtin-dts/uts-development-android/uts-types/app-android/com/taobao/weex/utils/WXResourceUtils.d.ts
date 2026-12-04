import NonUniformMapper from '../../../../com/taobao/weex/utils/SingleFunctionParser/NonUniformMapper';
import List from '../../../../java/util/List';
import Map from '../../../../java/util/Map';
import Shader from '../../../../android/graphics/Shader';
import Class from '../../../../java/lang/Class';
import FlatMapper from '../../../../com/taobao/weex/utils/SingleFunctionParser/FlatMapper';
export default class WXResourceUtils {
    public static class: Class<WXResourceUtils>;
    public constructor();
    public static getShader(param0: string, param1: number, param2: number): Shader;
    public static getColor(param0: string): number;
    public static getColor(param0: string, param1: number): number;
    public static isNamedColor(param0: string): boolean;
}
