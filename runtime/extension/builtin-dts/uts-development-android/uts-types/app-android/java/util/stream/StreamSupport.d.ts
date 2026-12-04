import IntStream from '../../../java/util/stream/IntStream';
import LongStream from '../../../java/util/stream/LongStream';
import OfLong from '../../../java/util/Spliterator/OfLong';
import Supplier from '../../../java/util/function/Supplier';
import OfDouble from '../../../java/util/Spliterator/OfDouble';
import DoubleStream from '../../../java/util/stream/DoubleStream';
import Stream from '../../../java/util/stream/Stream';
import OfInt from '../../../java/util/Spliterator/OfInt';
import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
export default class StreamSupport {
    public static class: Class<StreamSupport>;
    public static longStream(param0: OfLong, param1: boolean): LongStream;
    public static stream<T>(param0: Spliterator<any>, param1: boolean): Stream<any>;
    public static doubleStream(param0: Supplier<any>, param1: number, param2: boolean): DoubleStream;
    public static doubleStream(param0: OfDouble, param1: boolean): DoubleStream;
    public static longStream(param0: Supplier<any>, param1: number, param2: boolean): LongStream;
    public static stream<T>(param0: Supplier<any>, param1: number, param2: boolean): Stream<any>;
    public static intStream(param0: OfInt, param1: boolean): IntStream;
    public static intStream(param0: Supplier<any>, param1: number, param2: boolean): IntStream;
}
