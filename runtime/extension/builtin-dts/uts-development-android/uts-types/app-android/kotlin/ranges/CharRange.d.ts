import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
import Character from '../../java/lang/Character';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Companion from '../../kotlin/ranges/CharRange/Companion';
import Class from '../../java/lang/Class';
import CharProgression from '../../kotlin/ranges/CharProgression';
export default class CharRange extends CharProgression implements ClosedRange, OpenEndRange {
    public static class: Class<CharRange>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: string, param1: string);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public getEndInclusive(): Comparable<any>;
    public contains(param0: string): boolean;
    public getEndExclusive(): Character;
    public getStart(): Character;
    public isEmpty(): boolean;
    public getEndExclusive(): Comparable<any>;
    public getEndInclusive(): Character;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
