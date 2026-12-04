import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import Member from '../../../../java/lang/reflect/Member';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class EnumSerializer implements ObjectSerializer {
    public static class: Class<EnumSerializer>;
    public static instance: EnumSerializer;
    public constructor();
    public constructor(param0: Member);
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
