import FieldInfo from '../../../../../com/alibaba/fastjson/util/FieldInfo';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Field from '../../../../../java/lang/reflect/Field';
import BeanContext from '../../../../../com/alibaba/fastjson/serializer/BeanContext';
import Type from '../../../../../java/lang/reflect/Type';
import Map from '../../../../../java/util/Map';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Method from '../../../../../java/lang/reflect/Method';
export default class FieldDeserializer {
    public static class: Class<FieldDeserializer>;
    protected clazz: Class<any>;
    protected beanContext: BeanContext;
    public fieldInfo: FieldInfo;
    public constructor(param0: Class<any>, param1: FieldInfo);
    public setValue(param0: Object, param1: boolean): void;
    public setWrappedValue(param0: string, param1: Object): void;
    public setValue(param0: Object, param1: Object): void;
    public getOwnerClass(): Class<any>;
    public parseField(param0: DefaultJSONParser, param1: Object, param2: Type, param3: Map<any, any>): void;
    public setValue(param0: Object, param1: number): void;
    public setValue(param0: Object, param1: number): void;
    public getFastMatchToken(): number;
    public setValue(param0: Object, param1: string): void;
}
