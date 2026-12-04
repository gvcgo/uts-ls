import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Enumeration<E> {
    nextElement(): Object;
    hasMoreElements(): boolean;
}
