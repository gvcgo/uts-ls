import Throwable from '../../../../../java/lang/Throwable';
import Type from '../../../../../java/lang/reflect/Type';
import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import JavaBeanDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/JavaBeanDeserializer';
import ParserConfig from '../../../../../com/alibaba/fastjson/parser/ParserConfig';
export default class ThrowableDeserializer extends JavaBeanDeserializer {
    public static class: Class<ThrowableDeserializer>;
    public constructor(param0: ParserConfig, param1: Class<any>);
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
    protected deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: Object, param4: number, param5: number[]): Object;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: number): Object;
}
