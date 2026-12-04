import SNIServerName from '../../../javax/net/ssl/SNIServerName';
import Class from '../../../java/lang/Class';
export default class SNIMatcher {
    public static class: Class<SNIMatcher>;
    protected constructor(param0: number);
    public matches(param0: SNIServerName): boolean;
    public getType(): number;
}
