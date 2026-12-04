import FieldInfo from '../../../../com/alibaba/fastjson/util/FieldInfo';
import Class from '../../../../java/lang/Class';
import JSONType from '../../../../com/alibaba/fastjson/annotation/JSONType';
export default class SerializeBeanInfo {
    public static class: Class<SerializeBeanInfo>;
    protected typeKey: string;
    protected sortedFields: FieldInfo[];
    protected typeName: string;
    protected fields: FieldInfo[];
    protected beanType: Class<any>;
    protected features: number;
    protected jsonType: JSONType;
    public constructor(param0: Class<any>, param1: JSONType, param2: string, param3: string, param4: number, param5: FieldInfo[], param6: FieldInfo[]);
}
