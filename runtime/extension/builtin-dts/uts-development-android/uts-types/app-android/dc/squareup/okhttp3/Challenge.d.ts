import Charset from '../../../java/nio/charset/Charset';
import Map from '../../../java/util/Map';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Challenge {
    public static class: Class<Challenge>;
    public constructor(param0: string, param1: Map<any, any>);
    public constructor(param0: string, param1: string);
    public toString(): string;
    public authParams(): Map<any, any>;
    public realm(): string;
    public equals(param0: Object): boolean;
    public withCharset(param0: Charset): Challenge;
    public scheme(): string;
    public charset(): Charset;
    public hashCode(): number;
}
