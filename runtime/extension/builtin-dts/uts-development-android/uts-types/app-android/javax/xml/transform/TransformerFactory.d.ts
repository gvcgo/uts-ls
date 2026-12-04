import Transformer from '../../../javax/xml/transform/Transformer';
import Templates from '../../../javax/xml/transform/Templates';
import URIResolver from '../../../javax/xml/transform/URIResolver';
import Source from '../../../javax/xml/transform/Source';
import ErrorListener from '../../../javax/xml/transform/ErrorListener';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
export default class TransformerFactory {
    public static class: Class<TransformerFactory>;
    protected constructor();
    public getAssociatedStylesheet(param0: Source, param1: string, param2: string, param3: string): Source;
    public setFeature(param0: string, param1: boolean): void;
    public getAttribute(param0: string): Object;
    public getURIResolver(): URIResolver;
    public newTransformer(param0: Source): Transformer;
    public setURIResolver(param0: URIResolver): void;
    public setErrorListener(param0: ErrorListener): void;
    public getErrorListener(): ErrorListener;
    public newTemplates(param0: Source): Templates;
    public newTransformer(): Transformer;
    public setAttribute(param0: string, param1: Object): void;
    public getFeature(param0: string): boolean;
    public static newInstance(param0: string, param1: ClassLoader): TransformerFactory;
    public static newInstance(): TransformerFactory;
}
