import Iterator from '../../../java/util/Iterator';
import Class from '../../../java/lang/Class';
export default interface NamespaceContext {
    getNamespaceURI(param0: string): string;
    getPrefix(param0: string): string;
    getPrefixes(param0: string): Iterator<any>;
}
