import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Observable from '../../java/util/Observable';
export default interface Observer {
    update(param0: Observable, param1: Object): void;
}
