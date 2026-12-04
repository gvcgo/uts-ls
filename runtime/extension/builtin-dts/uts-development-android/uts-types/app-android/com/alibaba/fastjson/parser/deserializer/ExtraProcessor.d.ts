import ParseProcess from '../../../../../com/alibaba/fastjson/parser/deserializer/ParseProcess';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default interface ExtraProcessor extends ParseProcess {
    processExtra(param0: Object, param1: string, param2: Object): void;
}
