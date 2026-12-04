import Charset from '../../../java/nio/charset/Charset';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Pattern from '../../../java/util/regex/Pattern';
export default class MediaType {
    public static class: Class<MediaType>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public subtype(): string;
    public type(): string;
    public charset(): Charset;
    public charset(param0: Charset): Charset;
    public hashCode(): number;
    public static parse(param0: string): MediaType;
    public static get(param0: string): MediaType;
}
