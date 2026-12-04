import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
export default interface Lazy<T> {
    getValue(): Object;
    isInitialized(): boolean;
}
