import PropertyTypeMismatchException from '../../../android/view/inspector/PropertyReader/PropertyTypeMismatchException';
import Color from '../../../android/graphics/Color';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface PropertyReader {
    static PropertyTypeMismatchException: typeof PropertyTypeMismatchException;
    readBoolean(param0: number, param1: boolean): void;
    readColor(param0: number, param1: Color): void;
    readDouble(param0: number, param1: number): void;
    readObject(param0: number, param1: Object): void;
    readLong(param0: number, param1: number): void;
    readColor(param0: number, param1: number): void;
    readIntEnum(param0: number, param1: number): void;
    readColor(param0: number, param1: number): void;
    readChar(param0: number, param1: string): void;
    readGravity(param0: number, param1: number): void;
    readShort(param0: number, param1: number): void;
    readIntFlag(param0: number, param1: number): void;
    readResourceId(param0: number, param1: number): void;
    readFloat(param0: number, param1: number): void;
    readByte(param0: number, param1: number): void;
    readInt(param0: number, param1: number): void;
}
