import FieldDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/FieldDeserializer';
import Class from '../../../../../java/lang/Class';
import ParseContext from '../../../../../com/alibaba/fastjson/parser/ParseContext';
export default class ResolveTask {
    public static class: Class<ResolveTask>;
    public referenceValue: string;
    public fieldDeserializer: FieldDeserializer;
    public context: ParseContext;
    public ownerContext: ParseContext;
    public constructor(param0: ParseContext, param1: string);
}
