import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Consumer<T> {
    andThen(param0: Consumer<any>): Consumer<any>;
    accept(param0: Object): void;
}
