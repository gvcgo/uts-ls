import Cloneable from '../../java/lang/Cloneable';
import FieldPosition from '../../java/text/FieldPosition';
import AttributedCharacterIterator from '../../java/text/AttributedCharacterIterator';
import StringBuffer from '../../java/lang/StringBuffer';
import Field from '../../java/text/Format/Field';
import ParsePosition from '../../java/text/ParsePosition';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class Format implements Serializable, Cloneable {
    public static class: Class<Format>;
    static Field: typeof Field;
    protected constructor();
    public parseObject(param0: string): Object;
    public parseObject(param0: string, param1: ParsePosition): Object;
    public clone(): Object;
    public format(param0: Object): string;
    public format(param0: Object, param1: StringBuffer, param2: FieldPosition): StringBuffer;
    public formatToCharacterIterator(param0: Object): AttributedCharacterIterator;
}
