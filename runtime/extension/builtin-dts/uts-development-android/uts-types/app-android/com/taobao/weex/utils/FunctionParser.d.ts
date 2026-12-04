import LinkedHashMap from '../../../../java/util/LinkedHashMap';
import Lexer from '../../../../com/taobao/weex/utils/FunctionParser/Lexer';
import Map from '../../../../java/util/Map';
import { Token } from '../../../../com/taobao/weex/utils/FunctionParser/Token';
import Mapper from '../../../../com/taobao/weex/utils/FunctionParser/Mapper';
import Class from '../../../../java/lang/Class';
export default class FunctionParser<K, V> {
    public static class: Class<FunctionParser<any, any>>;
    public static SPACE: string;
    static Mapper: typeof Mapper;
    public constructor(param0: string, param1: Mapper<any, any>);
    public parse(): LinkedHashMap<any, any>;
}
