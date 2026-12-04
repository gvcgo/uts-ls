import Enumeration from '../../java/util/Enumeration';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class StringTokenizer implements Enumeration {
    public static class: Class<StringTokenizer>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string, param2: boolean);
    public constructor(param0: string, param1: string);
    public nextToken(param0: string): string;
    public nextElement(): Object;
    public countTokens(): number;
    public nextToken(): string;
    public hasMoreElements(): boolean;
    public hasMoreTokens(): boolean;
}
