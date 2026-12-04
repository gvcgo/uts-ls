import ObjectRef from '../../../kotlin/jvm/internal/Ref/ObjectRef';
import IntRef from '../../../kotlin/jvm/internal/Ref/IntRef';
import FloatRef from '../../../kotlin/jvm/internal/Ref/FloatRef';
import CharRef from '../../../kotlin/jvm/internal/Ref/CharRef';
import LongRef from '../../../kotlin/jvm/internal/Ref/LongRef';
import Class from '../../../java/lang/Class';
import ShortRef from '../../../kotlin/jvm/internal/Ref/ShortRef';
import BooleanRef from '../../../kotlin/jvm/internal/Ref/BooleanRef';
import ByteRef from '../../../kotlin/jvm/internal/Ref/ByteRef';
import DoubleRef from '../../../kotlin/jvm/internal/Ref/DoubleRef';
export default class Ref {
    public static class: Class<Ref>;
    static IntRef: typeof IntRef;
    static LongRef: typeof LongRef;
    static DoubleRef: typeof DoubleRef;
    static CharRef: typeof CharRef;
    static ShortRef: typeof ShortRef;
    static BooleanRef: typeof BooleanRef;
    static ByteRef: typeof ByteRef;
    static ObjectRef: typeof ObjectRef;
    static FloatRef: typeof FloatRef;
}
