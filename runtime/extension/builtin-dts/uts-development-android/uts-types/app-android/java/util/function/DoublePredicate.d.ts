import Class from '../../../java/lang/Class';
export default interface DoublePredicate {
    and(param0: DoublePredicate): DoublePredicate;
    negate(): DoublePredicate;
    test(param0: number): boolean;
    or(param0: DoublePredicate): DoublePredicate;
}
