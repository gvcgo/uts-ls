import FilterInputStream from '../../../../../java/io/FilterInputStream';
import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default class FlushedInputStream extends FilterInputStream {
    public static class: Class<FlushedInputStream>;
    public constructor(param0: InputStream);
    public skip(param0: number): number;
}
