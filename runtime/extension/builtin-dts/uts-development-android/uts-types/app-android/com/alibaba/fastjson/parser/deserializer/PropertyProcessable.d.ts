import Type from '../../../../../java/lang/reflect/Type';
import ParseProcess from '../../../../../com/alibaba/fastjson/parser/deserializer/ParseProcess';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default interface PropertyProcessable extends ParseProcess {
    getType(param0: string): Type;
    apply(param0: string, param1: Object): void;
}
