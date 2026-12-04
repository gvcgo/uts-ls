import Consumer from '../../../../java/util/function/Consumer';
import Stream from '../../../../java/util/stream/Stream';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface Builder<T> extends Consumer {
    add(param0: Object): Builder<any>;
    build(): Stream<any>;
    accept(param0: Object): void;
}
