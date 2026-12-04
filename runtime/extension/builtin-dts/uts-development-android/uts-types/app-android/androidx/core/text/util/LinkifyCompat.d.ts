import LinkifyMask from '../../../../androidx/core/text/util/LinkifyCompat/LinkifyMask';
import Spannable from '../../../../android/text/Spannable';
import ArrayList from '../../../../java/util/ArrayList';
import MatchFilter from '../../../../android/text/util/Linkify/MatchFilter';
import TextView from '../../../../android/widget/TextView';
import Matcher from '../../../../java/util/regex/Matcher';
import Class from '../../../../java/lang/Class';
import Pattern from '../../../../java/util/regex/Pattern';
import TransformFilter from '../../../../android/text/util/Linkify/TransformFilter';
import Comparator from '../../../../java/util/Comparator';
export default class LinkifyCompat {
    public static class: Class<LinkifyCompat>;
    static LinkifyMask: typeof LinkifyMask;
    public static addLinks(param0: Spannable, param1: Pattern, param2: string, param3: string[], param4: MatchFilter, param5: TransformFilter): boolean;
    public static addLinks(param0: TextView, param1: Pattern, param2: string): void;
    public static addLinks(param0: TextView, param1: Pattern, param2: string, param3: MatchFilter, param4: TransformFilter): void;
    public static addLinks(param0: Spannable, param1: number): boolean;
    public static addLinks(param0: Spannable, param1: Pattern, param2: string): boolean;
    public static addLinks(param0: Spannable, param1: Pattern, param2: string, param3: MatchFilter, param4: TransformFilter): boolean;
    public static addLinks(param0: TextView, param1: Pattern, param2: string, param3: string[], param4: MatchFilter, param5: TransformFilter): void;
    public static addLinks(param0: TextView, param1: number): boolean;
}
