import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Class from '../../../../java/lang/Class';
import SerializeConfig from '../../../../com/alibaba/fastjson/serializer/SerializeConfig';
import ParserConfig from '../../../../com/alibaba/fastjson/parser/ParserConfig';
export default interface Module {
    createSerializer(param0: SerializeConfig, param1: Class<any>): ObjectSerializer;
    createDeserializer(param0: ParserConfig, param1: Class<any>): ObjectDeserializer;
}
