import Properties from '../../../java/util/Properties';
import URIResolver from '../../../javax/xml/transform/URIResolver';
import Object from '../../../java/lang/Object';
import Result from '../../../javax/xml/transform/Result';
import Class from '../../../java/lang/Class';
import Source from '../../../javax/xml/transform/Source';
import ErrorListener from '../../../javax/xml/transform/ErrorListener';
export default class Transformer {
    public static class: Class<Transformer>;
    protected constructor();
    public setParameter(param0: string, param1: Object): void;
    public clearParameters(): void;
    public getOutputProperty(param0: string): string;
    public setOutputProperty(param0: string, param1: string): void;
    public getOutputProperties(): Properties;
    public getURIResolver(): URIResolver;
    public setURIResolver(param0: URIResolver): void;
    public setErrorListener(param0: ErrorListener): void;
    public transform(param0: Source, param1: Result): void;
    public getErrorListener(): ErrorListener;
    public setOutputProperties(param0: Properties): void;
    public reset(): void;
    public getParameter(param0: string): Object;
}
