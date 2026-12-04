import Class from '../../../java/lang/Class';
import FieldAttributes from '../../../com/google/gson/FieldAttributes';
export default interface ExclusionStrategy {
    shouldSkipField(param0: FieldAttributes): boolean;
    shouldSkipClass(param0: Class<any>): boolean;
}
