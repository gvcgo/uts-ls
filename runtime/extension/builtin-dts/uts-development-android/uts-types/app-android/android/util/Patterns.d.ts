import Matcher from '../../java/util/regex/Matcher';
import Class from '../../java/lang/Class';
import Pattern from '../../java/util/regex/Pattern';
export default class Patterns {
    public static class: Class<Patterns>;
    public static DOMAIN_NAME: Pattern;
    public static TOP_LEVEL_DOMAIN_STR: string;
    public static GOOD_IRI_CHAR: string;
    public static PHONE: Pattern;
    public static EMAIL_ADDRESS: Pattern;
    public static IP_ADDRESS: Pattern;
    public static WEB_URL: Pattern;
    public static TOP_LEVEL_DOMAIN: Pattern;
    public static TOP_LEVEL_DOMAIN_STR_FOR_WEB_URL: string;
    public static concatGroups(param0: Matcher): string;
    public static digitsAndPlusOnly(param0: Matcher): string;
}
