import Error from '../../../java/lang/Error';
import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class TransformerFactoryConfigurationError extends Error {
    public static class: Class<TransformerFactoryConfigurationError>;
    public constructor();
    public constructor(param0: Exception, param1: string);
    public constructor(param0: Exception);
    public constructor(param0: string);
    public getException(): Exception;
    public getMessage(): string;
}
