import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
export default interface MatchFilter {
    acceptMatch(param0: CharSequence, param1: number, param2: number): boolean;
}
