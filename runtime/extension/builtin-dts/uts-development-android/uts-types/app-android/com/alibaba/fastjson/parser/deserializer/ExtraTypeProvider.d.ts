import Type from '../../../../../java/lang/reflect/Type';
import ParseProcess from '../../../../../com/alibaba/fastjson/parser/deserializer/ParseProcess';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default interface ExtraTypeProvider extends ParseProcess {
    getExtraType(param0: Object, param1: string): Type;
}
