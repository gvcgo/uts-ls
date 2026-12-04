import Throwable from '../../../java/lang/Throwable';
import SourceLocator from '../../../javax/xml/transform/SourceLocator';
import TransformerException from '../../../javax/xml/transform/TransformerException';
import Class from '../../../java/lang/Class';
export default class TransformerConfigurationException extends TransformerException {
    public static class: Class<TransformerConfigurationException>;
    public constructor(param0: string, param1: SourceLocator, param2: Throwable);
    public constructor();
    public constructor(param0: string);
    public constructor(param0: string, param1: SourceLocator);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
