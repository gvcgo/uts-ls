import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Wrapper {
    unwrap<T>(param0: Class<any>): Object;
    isWrapperFor(param0: Class<any>): boolean;
}
