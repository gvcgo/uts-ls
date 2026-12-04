import List from '../../../java/util/List';
import Type from '../../../java/lang/reflect/Type';
import JSONSerializable from '../../../com/alibaba/fastjson/serializer/JSONSerializable';
import JSONSerializer from '../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class JSONPObject implements JSONSerializable {
    public static class: Class<JSONPObject>;
    public static SECURITY_PREFIX: string;
    public constructor();
    public constructor(param0: string);
    public getParameters(): List<any>;
    public setFunction(param0: string): void;
    public toString(): string;
    public toJSONString(): string;
    public getFunction(): string;
    public addParameter(param0: Object): void;
    public write(param0: JSONSerializer, param1: Object, param2: Type, param3: number): void;
}
