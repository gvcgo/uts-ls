import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface BiConsumer<T, U> {
    andThen(param0: BiConsumer<any, any>): BiConsumer<any, any>;
    accept(param0: Object, param1: Object): void;
}
