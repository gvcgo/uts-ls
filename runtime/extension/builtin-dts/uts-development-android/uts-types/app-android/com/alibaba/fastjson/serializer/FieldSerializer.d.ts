import FieldInfo from '../../../../com/alibaba/fastjson/util/FieldInfo';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import BeanContext from '../../../../com/alibaba/fastjson/serializer/BeanContext';
import RuntimeSerializerInfo from '../../../../com/alibaba/fastjson/serializer/FieldSerializer/RuntimeSerializerInfo';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Comparable from '../../../../java/lang/Comparable';
export default class FieldSerializer implements Comparable {
    public static class: Class<FieldSerializer>;
    protected writeNull: boolean;
    protected writeEnumUsingToString: boolean;
    protected fieldContext: BeanContext;
    protected writeEnumUsingName: boolean;
    protected persistenceXToMany: boolean;
    protected disableCircularReferenceDetect: boolean;
    protected serializeUsing: boolean;
    public fieldInfo: FieldInfo;
    protected features: number;
    protected browserCompatible: boolean;
    public constructor(param0: Class<any>, param1: FieldInfo);
    public writeValue(param0: JSONSerializer, param1: Object): void;
    public writePrefix(param0: JSONSerializer): void;
    public compareTo(param0: FieldSerializer): number;
    public compareTo(param0: Object): number;
    public getPropertyValue(param0: Object): Object;
    public getPropertyValueDirect(param0: Object): Object;
}
