import Type from '../../../../../java/lang/reflect/Type';
import JSONSerializable from '../../../../../com/alibaba/fastjson/serializer/JSONSerializable';
import JSONSerializer from '../../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class MappingFastJsonValue implements JSONSerializable {
    public static class: Class<MappingFastJsonValue>;
    public constructor(param0: Object);
    public getValue(): Object;
    public setJsonpFunction(param0: string): void;
    public getJsonpFunction(): string;
    public setValue(param0: Object): void;
    public write(param0: JSONSerializer, param1: Object, param2: Type, param3: number): void;
}
