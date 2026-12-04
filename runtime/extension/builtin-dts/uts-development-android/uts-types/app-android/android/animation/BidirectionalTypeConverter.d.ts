import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import TypeConverter from '../../android/animation/TypeConverter';
export default class BidirectionalTypeConverter<T, V> extends TypeConverter {
    public static class: Class<BidirectionalTypeConverter<any, any>>;
    public constructor(param0: Class<any>, param1: Class<any>);
    public invert(): BidirectionalTypeConverter<any, any>;
    public convertBack(param0: Object): Object;
}
