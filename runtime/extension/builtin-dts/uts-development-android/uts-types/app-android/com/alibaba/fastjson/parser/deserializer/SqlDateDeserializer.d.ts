import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import AbstractDateDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/AbstractDateDeserializer';
import Type from '../../../../../java/lang/reflect/Type';
import Object from '../../../../../java/lang/Object';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../../java/lang/Class';
export default class SqlDateDeserializer extends AbstractDateDeserializer implements ObjectDeserializer {
    public static class: Class<SqlDateDeserializer>;
    public static instance: SqlDateDeserializer;
    public static instance_timestamp: SqlDateDeserializer;
    public constructor();
    public constructor(param0: boolean);
    protected cast<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: Object): Object;
    protected castTimestamp<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: Object): Object;
    public getFastMatchToken(): number;
}
