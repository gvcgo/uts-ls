import Matcher from '../../../../java/util/regex/Matcher';
import Class from '../../../../java/lang/Class';
export default interface TransformFilter {
    transformUrl(param0: Matcher, param1: string): string;
}
