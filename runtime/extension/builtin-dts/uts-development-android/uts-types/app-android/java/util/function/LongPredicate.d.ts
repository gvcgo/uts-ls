import Class from '../../../java/lang/Class';
export default interface LongPredicate {
    and(param0: LongPredicate): LongPredicate;
    or(param0: LongPredicate): LongPredicate;
    test(param0: number): boolean;
    negate(): LongPredicate;
}
