import OutputStream from '../../../java/io/OutputStream';
import Cloneable from '../../../java/lang/Cloneable';
import Attributes from '../../../java/util/jar/Attributes';
import Map from '../../../java/util/Map';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class Manifest implements Cloneable {
    public static class: Class<Manifest>;
    public constructor();
    public constructor(param0: InputStream);
    public constructor(param0: Manifest);
    public read(param0: InputStream): void;
    public equals(param0: Object): boolean;
    public clone(): Object;
    public clear(): void;
    public write(param0: OutputStream): void;
    public getMainAttributes(): Attributes;
    public getAttributes(param0: string): Attributes;
    public getEntries(): Map<any, any>;
    public hashCode(): number;
}
