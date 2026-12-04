import Class from '../../../java/lang/Class';
export default interface IntPredicate {
    or(param0: IntPredicate): IntPredicate;
    test(param0: number): boolean;
    negate(): IntPredicate;
    and(param0: IntPredicate): IntPredicate;
}
