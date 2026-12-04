import Function from '../../../kotlin/Function';
import Class from '../../../java/lang/Class';
export default interface FunctionAdapter {
    getFunctionDelegate(): Function<any>;
}
