import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default interface TextDirectionHeuristicCompat {
    isRtl(param0: CharSequence, param1: number, param2: number): boolean;
    isRtl(param0: string[], param1: number, param2: number): boolean;
}
